<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Database\Seeders\MKDict\SuggestionsSeeder2 as SuggestionsSeeder;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;

class SeedVocabSuggestions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:seedVocabSuggestions
                                {--connection= : Database connection to use}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $db_connection = $this->option('connection') ?? '';
        if (empty($db_connection)) {
            $this->error("Database connection \'$db_connection\' not found");
            return 1;
        }

        Config::set('seeder_db_connection', $db_connection);

        DB::connection($db_connection)->table('mk_searchterms_kanjis')->truncate();
        DB::connection($db_connection)->table('mk_searchterms_readings')->truncate();
        DB::connection($db_connection)->table('mk_vocabsuggestions')->truncate();
        DB::connection($db_connection)->table('mk_kanjis_vocabsuggestions')->truncate();
        DB::connection($db_connection)->table('mk_readings_vocabsuggestions')->truncate();

        $this->info('Seeding suggestions. This usually takes 1-2 hours...');
        $this->call("db:seed", [
            '--database' => $db_connection,
            '--class' => SuggestionsSeeder::class
        ]);
        $this->info('Seeding suggestions complete.');
    }
}
