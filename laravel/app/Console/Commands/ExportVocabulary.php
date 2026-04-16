<?php

namespace App\Console\Commands;

use App\Helpers\VocabularyQueryParams;
use App\Helpers\TagQueryParams;
use App\Helpers\LiebiaoQueryParams;
use App\Helpers\QueryParams;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\File as FileHelper;
use Illuminate\Http\File;
use App\Models\User;
use App\Models\Vocabulary;
use App\Models\Liebiao;
use App\Models\Tag;
use Carbon\Carbon;
use App\Console\Commands\ExportAppData;

class ExportVocabulary extends Command
{
    const VOCABULARY_PAGE_SIZE = 500;
    const LIEBIAO_PAGE_SIZE = 500;
    const TAG_PAGE_SIZE = 500;
    const MAX_LOOP_SIZE = 10000;
    const CHUNK_MEM_SIZE = 1000000; //1000000 = 1MB

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:exportVocabulary
                                {user : ID of user}
                                {--client_id= : ID of client device}
                                {--date_from= : Export data created, edited, deleted after this date}
                                {--date_to= : Export data created, edited, deleted before this date}
                                {--stime : Query by true server create/update time}';


    private $user;
    private $client_id = 0;
    private $export_stats_file;
    private $date_from = null;
    private $date_to = null;
    private $use_server_time = null;

    /**
     * The current vocabulary index number. Exported vocabulary is spread acroess files that are numbered
     *
     * @var int
     */
    private $chunk_indices = [
        User::EXPORT_FILE_LIEBIAOS => 0,
        User::EXPORT_FILE_VOCABULARY => 0,
        User::EXPORT_FILE_TAGS => 0
    ];

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Exports user data from DB, which can be downloaded by client for enabling offline mode.';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        //Log::info('ExportVocabulary::handle()');
        $user_id = intval($this->argument('user'));
        $this->client_id = $this->option('client_id');
        $this->client_id = empty($this->client_id) ? 0 : $this->client_id;
        $this->user = User::where('id', $user_id)->first();

        if(empty($this->user)) {
            $this->error("No user found with id: $user_id");
            return 0;
        }

        $this->export_stats_file = $this->user->getExportStatsFile($this->client_id);

        //Log::info("setting sync range");
        $this->date_from = $this->option('date_from');
        $this->date_to = $this->option('date_to');
        $this->use_server_time = $this->option('stime');
        //Log::info("sync range set");

        //Laravel jobs are stored in memory, so need to reset class vars
        $this->chunk_indices = [
            User::EXPORT_FILE_LIEBIAOS => 0,
            User::EXPORT_FILE_VOCABULARY => 0,
            User::EXPORT_FILE_TAGS => 0
        ];
        $this->user->cleanExportDir($this->client_id);

        $export_meta = json_decode(Storage::get($this->export_stats_file));
        $export_meta->export_started = Carbon::now();
        if($this->date_from) {
            $export_meta->date_from = $this->date_from;
        }
        if($this->date_to) {
            $export_meta->date_to = $this->date_to;
        }
        if($this->use_server_time) {
            $export_meta->use_server_time = $this->use_server_time;
        }
        Storage::put($this->export_stats_file, json_encode($export_meta));

        $this->exportVocabulary();
        $this->exportLists();
        $this->exportTags();

        //$audio_dir = $user->getAudioFileDirectory();

        $export_meta = json_decode(Storage::get($this->export_stats_file));
        $export_meta->export_finished = Carbon::now();
        $export_meta->size = $this->caclExportSize();
        Storage::put($this->export_stats_file, json_encode($export_meta));

        return 0;
    }


    private function caclExportSize(): int
    {
        $size = 0;
        $files = Storage::files($this->user->getExportDirectory($this->client_id));
        foreach($files as $file) {
            $size += Storage::size($file);
        }
        $exportCommand = new ExportAppData();
        $postag_size = Storage::size($exportCommand->getPostTagsFile());
        $size += $postag_size;

        return $size;
    }

    /**
     * Calculates which vocab chunk index we need to be using
     * @return bool True if the chunk index was updated
     */
    private function isCurrentFileChunkFull($file): bool
    {
        $file_chunk = $this->getCurrentFileChunk($file);
        //Log::info("isCurrentFileChunkFull: $file_chunk");
        //Log::info(Storage::size($file_chunk));
        return Storage::size($file_chunk) > self::CHUNK_MEM_SIZE;
    }

    private function getCurrentFileChunk($file): string
    {
        $file_chunk = $this->user->getExportFile($file, $this->client_id, true, $this->chunk_indices[$file]);
        //$vocab_file .= '_' . strval($this->vocab_chunk_index) . '.json';
        return $file_chunk;
    }

    private function incrementFileChunk($file): bool
    {
        $file_chunk = $this->getCurrentFileChunk($file);
        if(Storage::exists($file_chunk)) {
            Storage::append($file_chunk, "]");
        }

        $this->chunk_indices[$file]++;
        $file_chunk = $this->getCurrentFileChunk($file);
        if(!Storage::exists($file_chunk)) {
            Storage::put($file_chunk, "[");
        }
        return true;
    }

    private function exportVocabulary()
    {
        $vocab_file = $this->user->getExportFile(User::EXPORT_FILE_VOCABULARY, $this->client_id, true, $this->chunk_indices[User::EXPORT_FILE_VOCABULARY]);
        if(!Storage::exists($vocab_file)) {
            Storage::put($vocab_file, "[");
        }

        // throw new \Exception('Testing exceptions!');

        $vocab_string = "";
        $query_params_data = [
            'page' => 0,
            'page_size' => self::VOCABULARY_PAGE_SIZE,
            'column' => VocabularyQueryParams::COLUMN_DATE_CREATED,
            'order' => 'desc'
        ];
        if(!empty($this->date_from)) {
            $query_params_data['date_from'] = $this->date_from;
        }
        if(!empty($this->date_to)) {
            $query_params_data['date_to'] = $this->date_to;
        }
        $query_params = new VocabularyQueryParams($query_params_data);
        $first_increment = true;

        //Log::info('Exporting vocab params:');
        //Log::info(print_r($query_params,true));

        for($page = 0; $page < self::MAX_LOOP_SIZE; $page++) {
            $query_params->page = $page;
            $vocabularies = Vocabulary::getVocabulary($query_params, $this->user, false, null, false, QueryParams::DATA_TYPE_INDEXED);
            if($vocabularies->taken <= 0)
            {
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_VOCABULARY), "]");
                break;
            }

            $vocab_string = trim(json_encode($vocabularies->data), " \t\n\r\0\x0B[]");
            if($this->isCurrentFileChunkFull(User::EXPORT_FILE_VOCABULARY)) {
                $this->incrementFileChunk(User::EXPORT_FILE_VOCABULARY);
                $vocab_string = trim($vocab_string, ",");
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_VOCABULARY), $vocab_string);
                $first_increment = false;
            } else {
                $vocab_string = trim($vocab_string, ",");
                if(!$first_increment) {
                    $vocab_string = ",$vocab_string";
                }
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_VOCABULARY), $vocab_string);
                $first_increment = false;
            }
            $vocab_string = "";
        }

        $export_meta = json_decode(Storage::get($this->export_stats_file));
        $export_meta->vocabulary->exported = Carbon::now();
        $export_meta->vocabulary->chunks = $this->chunk_indices[User::EXPORT_FILE_VOCABULARY] + 1;
        Storage::put($this->export_stats_file, json_encode($export_meta));
    }

    private function exportLists()
    {
        $liebiao_file = $this->user->getExportFile(User::EXPORT_FILE_LIEBIAOS, $this->client_id, true, $this->chunk_indices[User::EXPORT_FILE_LIEBIAOS]);
        if(!Storage::exists($liebiao_file)) {
            Storage::put($liebiao_file, "[");
        }

        $liebiao_string = "";
        $query_params_data = [
            'page' => 0,
            'page_size' => self::LIEBIAO_PAGE_SIZE
        ];
        if(!empty($this->date_from)) {
            $query_params_data['date_from'] = $this->date_from;
        }
        if(!empty($this->date_to)) {
            $query_params_data['date_to'] = $this->date_to;
        }
        $query_params = new LiebiaoQueryParams($query_params_data);
        $first_increment = true;

        for($page = 0; $page < self::MAX_LOOP_SIZE; $page++) {
            $query_params->page = $page;
            $liebiaos = Liebiao::getLiebiaos($query_params, $this->user, false, true, QueryParams::DATA_TYPE_INDEXED);
            if($liebiaos->taken <= 0) {
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_LIEBIAOS), "]");
                break;
            }

            $liebiao_string = trim(json_encode($liebiaos->data), " \t\n\r\0\x0B[]");
            if($this->isCurrentFileChunkFull(User::EXPORT_FILE_LIEBIAOS)) {
                $this->incrementFileChunk(User::EXPORT_FILE_LIEBIAOS);
                $liebiao_string = trim($liebiao_string, ",");
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_LIEBIAOS), $liebiao_string);
                $first_increment = false;
            } else {
                $liebiao_string = trim($liebiao_string, ",");
                if(!$first_increment) {
                    $liebiao_string = ",$liebiao_string";
                }
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_LIEBIAOS), $liebiao_string);
                $first_increment = false;
            }
            $liebiao_string = "";
        }

        $export_meta = json_decode(Storage::get($this->export_stats_file));
        $export_meta->liebiaos->exported = Carbon::now();
        $export_meta->liebiaos->chunks = $this->chunk_indices[User::EXPORT_FILE_LIEBIAOS] + 1;
        Storage::put($this->export_stats_file, json_encode($export_meta));
    }

    private function exportTags()
    {
        $tags_file = $this->user->getExportFile(User::EXPORT_FILE_TAGS, $this->client_id, true, $this->chunk_indices[User::EXPORT_FILE_TAGS]);
        if(!Storage::exists($tags_file)) {
            Storage::put($tags_file, "[");
        }

        $tag_string = "";
        $query_params_data = [
            'page' => 0,
            'page_size' => self::TAG_PAGE_SIZE
        ];
        if(!empty($this->date_from)) {
            $query_params_data['date_from'] = $this->date_from;
        }
        if(!empty($this->date_to)) {
            $query_params_data['date_to'] = $this->date_to;
        }
        $query_params = new TagQueryParams($query_params_data);
        $first_increment = true;

        for($page = 0; $page < self::MAX_LOOP_SIZE; $page++) {
            $query_params->page = $page;
            $tags = Tag::getTags($query_params, $this->user, false, true, QueryParams::DATA_TYPE_INDEXED);
            if($tags->taken <= 0) {
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_TAGS), "]");
                break;
            }

            $tag_string = trim(json_encode($tags->data), " \t\n\r\0\x0B[]");
            if($this->isCurrentFileChunkFull(User::EXPORT_FILE_TAGS)) {
                $this->incrementFileChunk(User::EXPORT_FILE_TAGS);
                $tag_string = trim($tag_string, ",");
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_TAGS), $tag_string);
                $first_increment = false;
            } else {
                $tag_string = trim($tag_string, ",");
                if(!$first_increment) {
                    $tag_string = ",$tag_string";
                }
                Storage::append($this->getCurrentFileChunk(User::EXPORT_FILE_TAGS), $tag_string);
                $first_increment = false;
            }
            $tag_string = "";
        }

        $export_meta = json_decode(Storage::get($this->export_stats_file));
        $export_meta->tags->exported = Carbon::now();
        $export_meta->tags->chunks = $this->chunk_indices[User::EXPORT_FILE_TAGS] + 1;
        Storage::put($this->export_stats_file, json_encode($export_meta));
    }
}
