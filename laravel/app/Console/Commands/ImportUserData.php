<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use App\Helpers\StringHelpers;

class ImportUserData extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:importUserData
                            {--ik : Ignore foreign and unique key checks}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Imports user data in SQL format from the data dir.';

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
        DB::statement('SET SESSION autocommit=0;');
        // DB::statement('SET SESSION sql_log_bin=0;');

        if($this->option('ik')) {
            DB::statement('SET SESSION unique_checks=0;');
            DB::statement('SET SESSION foreign_key_checks=0;');
        }

        if(Storage::exists(config('bigdata.user_file'))) {
            $this->info('Importing users...');
            $user_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.user_file')])));
            //$user_file = str_replace("\\", "\\\\", $user_file);
            DB::statement("LOAD DATA INFILE '$user_file' INTO TABLE users FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        if(Storage::exists(config('bigdata.vocab_file'))) {
            $this->info('Importing vocabularies...');
            //$vocab_file = storage_path('app\\' . config('bigdata.vocab_file'));
            $vocab_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.vocab_file')])));
            //$vocab_file = str_replace("\\", "\\\\", $vocab_file);
            DB::statement("LOAD DATA INFILE '$vocab_file' INTO TABLE vocabularies FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        if(Storage::exists(config('bigdata.head_file'))) {
            $this->info('Importing heads...');
            //$head_file = storage_path('app\\' . config('bigdata.head_file'));
            $head_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.head_file')])));
            //$head_file = str_replace("\\", "\\\\", $head_file);
            DB::statement("LOAD DATA INFILE '$head_file' INTO TABLE heads FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        if(Storage::exists(config('bigdata.liebiao_file'))) {
            $this->info('Importing liebiaos...');
            $liebiao_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.liebiao_file')])));
            DB::statement("LOAD DATA INFILE '$liebiao_file' INTO TABLE liebiaos FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        if(Storage::exists(config('bigdata.tag_file'))) {
            $this->info('Importing tags...');
            $tag_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.tag_file')])));
            DB::statement("LOAD DATA INFILE '$tag_file' INTO TABLE tags FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        if(Storage::exists(config('bigdata.audio_file'))) {
            $this->info('Importing audio...');
            $audio_file = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('bigdata.audio_file')])));
            DB::statement("LOAD DATA INFILE '$audio_file' INTO TABLE audio_files FIELDS TERMINATED BY '".config('bigdata.sep')."' OPTIONALLY ENCLOSED BY '\"';");
        }

        DB::statement('COMMIT;');
        return 0;
    }
}
