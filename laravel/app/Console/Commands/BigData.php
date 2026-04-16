<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Contracts\Hashing\Hasher;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File as FileHelper;
use Illuminate\Http\File;
use App\Models\Vocabulary;
use App\Models\Role;
use App\Models\Subscription;
use App\Models\User;
use App\Models\Liebiao;
use App\Models\UserSettings;
use App\Helpers\StringHelpers;
use Carbon\Carbon;
use Illuminate\Config\Repository;

class BigData extends Command
{
    private $user_id_start = 0; //id's of users created
    private $user_id_end = 0; //id's of users created

    private $id_of_last_vocab = 0;
    private $id_of_last_head = 0;
    private $id_of_last_liebiao = 0;
    private $id_of_last_tag = 0;

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:bigData
                            {--user=}
                            {--users=}
                            {--audio : Create audio files}
                            {--keep : Dont delete SQL export files after import}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Generate a big data for users.';

    /**
     * SQL field seperator
     *
     * @var string
     */
    private $sep = ',';

    /**
     * SQL null field
     * @var string
     */
    private $null_field = '\N';

    /**
     * Generating big data for a single user
     *
     * @var bool
     */
    private $single_user_mode = false;

    private $user_file = null;
    private $vocab_file = null;
    private $head_file = null;
    private $liebiao_file = null;
    private $tag_file = null;
    private $audio_file = null;

    private $sample_audio_info = null;
    private $sample_audio = null;

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->sep = config('bigdata.sep');
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        if(empty($this->option('user')) && empty($this->option('users'))) {
            $this->error('Must supply either --user or --users arguments');
            return 1;
        }

        $user_id = intval($this->option('user'));
        $this->single_user_mode = $user_id > 0;

        $user = null;
        if($this->single_user_mode) {
            $user = User::where('id', $user_id)->first();
        } else {
            $user = User::orderBy('id', 'desc')->first();
        }

        if(empty($user)) {
            $this->error('No user found. Cannot generate big data. Did you seed the DB?');
            return 1;
        }

        $last_vocab = DB::table('vocabularies')->orderBy('id', 'desc')->first();
        if(empty($last_vocab)) {
            $this->error('No vocabulary available. Cannot generate big data. Did you seed the DB?');
            return 1;
        }
        $this->id_of_last_vocab = $last_vocab->id;

        $last_liebiao = DB::table('liebiaos')->orderBy('id', 'desc')->first();
        $this->id_of_last_liebiao = $last_liebiao->id;

        $last_tag = DB::table('tags')->orderBy('id', 'desc')->first();
        $this->id_of_last_tag = $last_tag->id;

        if(!Storage::exists(config('bigdata.data_dir'))) {
            Storage::makeDirectory(config('bigdata.data_dir'));
        }

        $this->user_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.user_file')]))),
             'w');
        $this->vocab_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.vocab_file')]))),
             'w');
        $this->head_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.head_file')]))),
             'w');
        $this->liebiao_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.liebiao_file')]))),
             'w');
        $this->tag_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.tag_file')]))),
             'w');
        $this->audio_file = fopen(
            StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.audio_file')]))),
             'w');

        if($this->option('audio')) {
            $this->sample_audio_info = DB::table('audio_files')->where('user_id', $user->id)->first();
            $this->sample_audio = StringHelpers::makePath([$user->getAudioFileDirectory(), $this->sample_audio_info->file_name]);
        }

        if($this->single_user_mode) {
            $this->info('Generating data for '.$user->email);
            $this->info('Generating vocabularies...');
            $this->generateLiebiaosForUserID($user->id);
            $this->generateVocabForUserID($user->id);
            $this->generateTagsForUserID($user->id);
        } else {
            $this->info('Generating users...');
            $this->generateUserData($user);
            $this->info('Generating vocabularies...');
            $this->generateVocabularyDataForUsers($this->user_id_start, $this->user_id_end);
        }

        $this->call('manakyun:importUserData', [
            //'--ik' => 'true' //ignore foreign keys for faster importing. USE WITH CAUTION
        ]);

        if(!$this->option('keep')) {
            Storage::delete([
                config('bigdata.user_file'),
                config('bigdata.vocab_file'),
                config('bigdata.head_file'),
                config('bigdata.liebiao_file'),
                config('bigdata.tag_file'),
                config('bigdata.audio_file')
            ]);
        }

        return 0;
    }

    public function generateTagsForUserID(int $user_id): bool
    {
        $tag_count = config('user.max_tags.premium');
        $now = new Carbon();

        for($i = 0; $i < $tag_count; $i++) {
            $tag_id = ++$this->id_of_last_tag;
            $tag_data = [
                'id' => $tag_id,
                'user_id' => $user_id,
                'title' => "tag_{$user_id}_{$tag_id}",
                'title_reduced' => "tag_{$user_id}_{$tag_id}",
                'description' => 'my custom tag',
                'created_at' => $now,
                'updated_at' => $now,
            ];
            fputcsv($this->tag_file, array_values($tag_data), $this->sep);
        }


        return true;
    }

    public function generateLiebiaosForUserID(int $user_id): bool
    {
        $liebiao_count = config('user.max_liebiaos.premium');
        $now = new Carbon();

        $max_liebiao_rgt = DB::table('liebiaos')->where('user_id', $user_id)->max('rgt');

        for($i = 0; $i < $liebiao_count; $i++) {
            $liebiao_id = ++$this->id_of_last_liebiao;
            $liebiao_data = [
                'id' => $liebiao_id,
                'user_id' => $user_id,
                'parent_id' => $this->null_field,
                'title' => "list_{$user_id}_{$liebiao_id}",
                'title_reduced' => "list_{$user_id}_{$liebiao_id}",
                'description' => 'my custom list',
                'total' => 0,
                'is_quiz' => 0,
                'lft' => ++$max_liebiao_rgt,
                'rgt' => ++$max_liebiao_rgt,
                'created_at' => $now,
                'updated_at' => $now,
            ];
            fputcsv($this->liebiao_file, array_values($liebiao_data), $this->sep);
        }
        return true;
    }

    public function generateVocabForUserID(int $user_id): bool
    {
        $vocabulary_count = config('user.max_vocabulary.premium');
        $now = new Carbon();

        $user = User::where('id', $user_id)->first();
        if(empty($user)) {
            $this->error('Generated user not found: generateVocabForUserID()');
            return false;
        }

        $audio_dir = $user->getAudioFileDirectory();

        for($i = 0; $i < $vocabulary_count; $i++) {
            $this->id_of_last_vocab++;
            $vocab_id = $this->id_of_last_vocab;

            $vocab_data = [
                'id' => $vocab_id,
                'user_id' => $user_id,
                'status' =>  'unfamiliar',
                'last_quiz' => $this->null_field,
                'next_quiz' => $this->null_field,
                'quiz_blocked' => $this->null_field,
                'total_quizzed' => 0,
                'total_right' => 0,
                'difficulty' => 0,
                'word' => 1,
                'last_quiz_verdict' => $this->null_field,
                'no_quiz' => 0,
                'created_at' => $now,
                'updated_at' => $now,
            ];
            fputcsv($this->vocab_file, array_values($vocab_data), $this->sep);

            $head_data = [
                'id' => $this->null_field,
                'vocabulary_id' => $vocab_id,
                'text_normalized' => "{楽:たの}しむ$user_id",
                'text_reduced' => "楽しむ$user_id",
                'text_canonical' => "たのしむ$user_id",
                'variant' => 0,
                'created_at' => $now,
                'updated_at' => $now
            ];
            fputcsv($this->head_file, array_values($head_data), $this->sep);

            $head_data = [
                'id' => $this->null_field,
                'vocabulary_id' => $vocab_id,
                'text_normalized' => "{愉:たの}しむ$user_id",
                'text_reduced' => "愉しむ$user_id",
                'text_canonical' => "たのしむ$user_id",
                'variant' => 0,
                'created_at' => $now,
                'updated_at' => $now
            ];
            fputcsv($this->head_file, array_values($head_data), $this->sep);

            if($this->option('audio')) {
                $new_audio = null;
                $file_name = null;
                do {
                    $file_name = StringHelpers::randomFilename()."." . $this->sample_audio_info->extension;
                    $new_audio = StringHelpers::makePath([$audio_dir, $file_name]);
                } while(Storage::exists($new_audio));

                /**
                 *             $table->id();
                 *  $table->unsignedBigInteger('user_id');
                * $table->unsignedBigInteger('vocabulary_id');
                * $table->char('file_name', 255);
                * $table->char('original_name', 255);
                * $table->char('extension', 100);
                * $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
                * $table->foreign('user_id')->references('id')->on('users');
                * $table->timestamps();
                 */

                if(Storage::copy($this->sample_audio, $new_audio)) {
                    $audio_data = [
                        'id' => $this->null_field,
                        'user_id' => $user_id,
                        'vocabulary_id' => $vocab_id,
                        'file_name' => $file_name,
                        'original_name' => $this->sample_audio_info->original_name,
                        'extension' => $this->sample_audio_info->extension,
                        'created_at' => $now,
                        'updated_at' => $now
                    ];
                    fputcsv($this->audio_file, array_values($audio_data), $this->sep);
                }
            }
        }

        return true;
    }

    public function generateVocabularyDataForUsers($user_id_start, $user_id_end)
    {
        for($i = $user_id_start; $i <= $user_id_end; $i++) {
            $this->generateVocabForUserID($i);
            $this->generateLiebiaosForUserID($i);
            $this->generateTagsForUserID($i);
        }
        /*
        $batches = 100;
        $batch_count = 0;
        $batch_size = 1000;

        $all_users = false;
        $user_id = $this->user_id_start;

        do {
            $batch_count++;
            for($i = 0; $i < $batch_size; $i++) {
                $user_id++;
                if($user_id >= $this->user_id_end) {
                    $all_users = true;
                    break;
                }
                // vocabs
                $this->generateVocabForUserID($user_id);
            }
        } while(!$all_users && $batch_count < $batches);
        */
    }

    public function generateUserData($user, bool $create_data_dirs = false)
    {
        $user_count = intval($this->option('users'));
        $now = new Carbon();
        $data_dirs = [];

        $user_id = $user->id;
        $this->user_id_start = $user_id;
        $this->user_id_end = $user_id;
        $pass = '$2y$10$3Z04f8LNmO/9vCS0A.mwdu6vOmANSbYoSYSPLRrc/5r..5qfnyW/2'; //1234
        //$created = $user->created_at;
        //$updated = $user->updated_at;
        $email = "";

        for($i = 0; $i < $user_count; $i++) {
            $data_dir = StringHelpers::randomFilename();
            if($create_data_dirs) $data_dirs[] = $data_dir;
            $user_id++;
            $this->user_id_end++;
            $email = "em$user_id@gmail.com";
            /*
            $table->id();
            $table->string('name')->nullable();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->char('data_dir', 20)->unique();
            $table->dateTime('last_vocab_update')->nullable()->default(null);
            $table->rememberToken();
            $table->timestamps();
            */
            $user_data = [
                'id' => $user_id,
                'name' => $this->null_field,
                'email' => $email,
                'email_verified_at' => $this->null_field,
                'password' => $pass,
                'data_dir' => $data_dir,
                'last_vocab_update' => $this->null_field,
                'remember_token' => $this->null_field,
                'created_at' => $now,
                'updated_at' => $now
            ];
            fputcsv($this->user_file, array_values($user_data), $this->sep);
        }
        if($create_data_dirs) {
            Storage::makeDirectory(StringHelpers::makePath([config('user.user_storage_path'), $data_dir]));
        }
    }
}
