<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Contracts\Hashing\Hasher;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File as FileHelper;
use Illuminate\Http\File;
use App\Http\Controllers\UserController;
use App\Models\Vocabulary;
use App\Models\Role;
use App\Models\Subscription;
use App\Models\User;
use App\Models\Liebiao;
use App\Models\UserSettings;
use App\Helpers\StringHelpers;
use Carbon\Carbon;

class CreateUser extends Command
{
    const MAX_BUFFER_LENGTH = 2000;

    private $created_tags = array(); // [id:number, content:string]
    private $postags = array(); // [id:number, content:string]

    private $heads_buffer = array();
    private $translations_buffer = array();
    private $liebiao_vocabulary_buffer = array();
    private $tag_vocabulary_buffer = array();
    private $postag_vocabulary_buffer = array();
    private $audio_files_buffer = array();
    private $examples_buffer = array();
    private $hints_buffer = array();
    private $notes_buffer = array();

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:createUser
                                {email : email address of the user}
                                {role : ADMIN, USER, DEVELOPER, TESTER}
                                {password? : If no password supplied, password input is prompted}
                                {--subscription_package=* : premium_1, premium_2}
                                ';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a new user with the given values';

    private Hasher $hasher;

    /**
     * Dev enviornment is local (ie not production)
     *
     * @var bool
     */
    private bool $isLocal;

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct(Hasher $hasher)
    {
        parent::__construct();
        $this->hasher = $hasher;
        $this->isLocal = strcmp(env('APP_ENV', ''), 'local') == 0;
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $success = $this->doHandle();

        if($success) {
            $this->info('New user created');
            return 0;
        } else {
            $this->error('Failed to create new user');
            return 1;
        }
    }

    /**
     * Execute the console command.
     *
     * @return bool
     */
    public function doHandle(): bool
    {
        if(!$this->isReady()) return false;

        $email = $this->argument('email');
        $role = $this->argument('role');
        $subscriptions = $this->option('subscription_package');
        $password = $this->argument('password');

        $role = Role::where('name', $role)->first();
        if(empty($role)) {
            $this->error('Ivalid role provided');
            return false;
        }

        foreach($subscriptions as $subscription) {
            if(!in_array($subscription, Subscription::PACKAGE_TYPES)) {
                $this->error('Ivalid subscription type provided');
                return false;
            }
        }


        if(empty($password)) {
            do {
                $passwordInput = $this->secret("Enter alphanumeric password for user $email");
                $passwordInputConfirmation = $this->secret('Confirm password');
                $passwordsMatch = strcmp($passwordInput, $passwordInputConfirmation) == 0;
                if( empty($passwordInput) || empty($passwordInputConfirmation) || !$passwordsMatch ) {
                    $this->error('Password prompts must be at least 6 characters and matching. Please try again.');
                }
                $password = $passwordInput;
            } while( !$passwordsMatch || strlen($password) < 6);
        }

        $userModel = null;

        $user_data_dir = null;
        do {
            $user_data_dir = StringHelpers::randomFilename();
        } while(Storage::exists($user_data_dir));

        $userModel = User::create([
            'email' => $email,
            'password' => $this->hasher->make($password),
            'data_dir' => $user_data_dir
        ]);

        /* UserSettings::create([
            'user_id' => $userModel->id
        ]); */

        Storage::makeDirectory(config('user.user_storage_path') . "\\$user_data_dir");
        Storage::makeDirectory($userModel->getAudioFileDirectory());

        foreach($subscriptions as $subscription) {
            $subscriptionModel = Subscription::create([
                'user_id' => $userModel->id,
                'package' => $subscription,
                'active' => 1
            ]);
            $userModel->subscriptions()->save($subscriptionModel);
        }


        $userModel->roles()->save($role);

        // $clientId = app(UserController::class)->getAClientId();

        /* $now = Carbon::now();
        //create default tags
        $defaultTags = json_decode(Storage::get('seeders\\defaultUserTags.json'));
        foreach($defaultTags as $defaultTag) {
            $indexed_tag_title = StringHelpers::makeSearchableText($defaultTag->title);
            $tag_id = DB::table('tags')->insertGetId([
                "user_id" => $userModel->id,
                "title" => $defaultTag->title,
                "title_searchable" => $indexed_tag_title,
                "description" => $defaultTag->desc,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $this->created_tags[] = [
                'id' => $tag_id,
                'content' => $indexed_tag_title
            ];
        }

        //create default liebiaos
        $defaultLiebiaos = json_decode(Storage::get('seeders\\defaultLiebiaos.json'));
        foreach($defaultLiebiaos as $defaultLiebiao) {
            Liebiao::createLiebiaosFromTree($userModel, $defaultLiebiao);
        }

        //create default vocabularies
        $this->info('Creating default vocabularies...');
        $this->createVocabularies($userModel); */

        return true;
    }

    public function getTagIDByTtitle(string $title_reduced)
    {
        foreach($this->created_tags as $tag) {
            if($tag['content'] == $title_reduced) return $tag['id'];
        }
        return null;
    }

    public function getPostagIDByTtitle(string $title_reduced)
    {
        if(empty($this->postags)) {
            $this->info('populating postags...');
            $postags = DB::table('postags')->get();
            foreach($postags as $postag) {
                $this->postags[] = [
                    'id' => $postag->id,
                    'content' => $postag->title,
                ];
            }
        }

        foreach($this->postags as $postag) {
            if($postag['content'] == $title_reduced) return $postag['id'];
        }
        return null;
    }

    public function createVocabularies(User $user): int
    {
        $now = Carbon::now(); //dont call any Carbon methods on this to change date

        $defaultVocabs = json_decode(Storage::get('seeders\\defaultVocabularies.json'));

        foreach($defaultVocabs as $defaultVocab) {
            //is word?
            $word = true;
            if(!empty($defaultVocab->tags)) {
                foreach($defaultVocab->tags as $tag) {
                    if($tag === "sentence" || $tag === "phrase" || $tag === "kimarimonku") {
                        $word = false;
                    }
                }
            }

            $vocab_id = DB::table('vocabularies')->insertGetId([
                "user_id" => $user->id,
                "word" => $word,
                'created_at' => $now,
                'updated_at' => $now,
                'touched' => $now->timestamp,
            ]);

            $this->heads_buffer[] = [
                "vocabulary_id" => $vocab_id,
                "text_raw" => StringHelpers::normalizeText($defaultVocab->head),
                "text_searchable_kanji_only" => StringHelpers::makeSearchableTextKanjiOnly($defaultVocab->head),
                "text_searchable_kana_only" => StringHelpers::makeSearchableTextKanaOnly($defaultVocab->head),
                "variant" => false,
            ];

            if(!empty($defaultVocab->variants)) {
                foreach($defaultVocab->variants as $variant) {
                    $this->heads_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "text_raw" => StringHelpers::normalizeText($variant),
                        "text_searchable_kanji_only" => StringHelpers::makeSearchableTextKanjiOnly($variant),
                        "text_searchable_kana_only" => StringHelpers::makeSearchableTextKanaOnly($variant),
                        "variant" => true,
                    ];
                }
            }

            if(!empty($defaultVocab->translations)) {
                foreach($defaultVocab->translations as $translation) {
                    $this->translations_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "text_raw" => StringHelpers::normalizeText($translation),
                        "text_searchable" => StringHelpers::makeSearchableText($translation),
                    ];
                }
            }

            if(!empty($defaultVocab->liebiaos)) {
                foreach($defaultVocab->liebiaos as $liebiao) {
                    $liebiao_id = Liebiao::createLiebiaosFromTree($user, Liebiao::pathToTree(">", $liebiao));
                    $this->liebiao_vocabulary_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "liebiao_id" => $liebiao_id
                    ];
                }
            }

            if(!empty($defaultVocab->tags)) {
                foreach($defaultVocab->tags as $tag) {
                    $tag_id = 0;
                    //$tagModel = DB::table('tags')->where('user_id', $user->id)->where('title_reduced', StringHelpers::normalizeAndReduceText($tag))->first();
                    $tag_id = $this->getTagIDByTtitle(StringHelpers::makeSearchableText($tag));
                    if(empty($tag_id)) {
                        $tag_id = DB::table('tags')->insertGetId([
                            "user_id" => $user->id,
                            "title" => $tag,
                            "title_searchable" => StringHelpers::makeSearchableText($tag),
                            'created_at' => $now,
                            'updated_at' => $now,
                            'touched' => $now->timestamp,
                        ]);
                        $this->created_tags[] = [
                            'id' => $tag_id,
                            'content' => StringHelpers::makeSearchableText($tag)
                        ];
                    }

                    $this->tag_vocabulary_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "tag_id" => $tag_id
                    ];
                }
            }

            if(!empty($defaultVocab->postags)) {
                foreach($defaultVocab->postags as $postag) {
                    $postag_id = $this->getPostagIDByTtitle($postag);
                    if(empty($postag_id)) {
                        $this->info("postag not found: $postag");
                        throw new \Exception("postag not found: $postag");
                    }
                    $this->postag_vocabulary_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "postag_id" => $postag_id
                    ];
                }
            }

            if(!empty($defaultVocab->audio)) {
                $audio_file_original_name = trim($defaultVocab->audio);
                $audio_file = new File(storage_path('app/seeders/audio/').$audio_file_original_name);
                $audio_file_hashed_name = $audio_file->hashName();
                Storage::putFileAs($user->getAudioFileDirectory(), $audio_file, $audio_file_hashed_name);
                $this->audio_files_buffer[] = [
                    'user_id' => $user->id,
                    'vocabulary_id' => $vocab_id,
                    'file_name' => $audio_file_hashed_name,
                    'original_name' => $audio_file_original_name,
                    'extension' => $audio_file->extension(),
                ];
            }

            if(!empty($defaultVocab->examples)) {
                foreach($defaultVocab->examples as $example) {
                    $this->examples_buffer[] = [
                        "vocabulary_id" => $vocab_id,
                        "text_raw" => StringHelpers::normalizeText($example->head),
                        "text_searchable_kanji_only" => StringHelpers::makeSearchableTextKanjiOnly($example->head),
                        "text_searchable_kana_only" => StringHelpers::makeSearchableTextKanaOnly($example->head),
                        "translation_raw" => StringHelpers::normalizeText($example->translation),
                        "translation_searchable" => StringHelpers::makeSearchableText($example->translation),
                    ];
                }
            }

            if(!empty($defaultVocab->hint)) {
                $this->hints_buffer[] = [
                    "vocabulary_id" => $vocab_id,
                    "text_raw" => StringHelpers::normalizeText($defaultVocab->hint),
                    "text_searchable" => StringHelpers::makeSearchableText($defaultVocab->hint),
                ];
            }

            if(!empty($defaultVocab->note)) {
                $this->notes_buffer[] = [
                    "vocabulary_id" => $vocab_id,
                    "text_raw" => StringHelpers::normalizeText($defaultVocab->note),
                    "text_searchable" => StringHelpers::makeSearchableText($defaultVocab->note),
                ];
            }
        }

        $this->flushBuffers();

        $user->last_vocab_touch = (Carbon::now())->timestamp;
        $user->save();

        return 0;
    }

    public function flushBuffers(): void
    {
        DB::table('heads')->insert($this->heads_buffer);
        $this->heads_buffer = array();

        DB::table('translations')->insert($this->translations_buffer);
        $this->translations_buffer = array();

        DB::table('liebiao_vocabulary')->insert($this->liebiao_vocabulary_buffer);
        $this->liebiao_vocabulary_buffer = array();

        DB::table('tag_vocabulary')->insert($this->tag_vocabulary_buffer);
        $this->tag_vocabulary_buffer = array();

        DB::table('postag_vocabulary')->insert($this->postag_vocabulary_buffer);
        $this->postag_vocabulary_buffer = array();

        DB::table('audio_files')->insert($this->audio_files_buffer);
        $this->audio_files_buffer = array();

        DB::table('examples')->insert($this->examples_buffer);
        $this->examples_buffer = array();

        DB::table('hints')->insert($this->hints_buffer);
        $this->hints_buffer = array();

        DB::table('notes')->insert($this->notes_buffer);
        $this->notes_buffer = array();

    }


    /**
     * Aborts the command if prerequisites are not met (db seed etc.).
     *
     * @return void
     */
    public function isReady(): bool
    {
        //If no roles are found, then the DB has not been seeded yet
        $first_role = Role::first();
        if(empty($first_role)) {
            $this->error('DB records for roles not found. Is the database seeded?');
            return false;
        }

        if(!$this->doesUserDataDirExist()) {
            $this->error('User data dir has not been created yet.');
            return false;
        }

        return true;
    }

    /**
     * Checks if user data dir already exists
     *
     * @return void
     */
    public function doesUserDataDirExist(): bool
    {
        return Storage::exists(config('user.user_storage_path'));
    }
}
