<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Database\Seeders\MKDict\MkEntriesCompactSeeder;
use Illuminate\Support\Facades\Config;

class SeedCompactEntries extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:seedCompactEntries
                                {--connection= : Database connection to use}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Seed compact entries for dictionary';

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

        $this->info('Seeding compact dictionary entries. This usually takes 1-2 hours...');
        $this->call("db:seed", [
            '--database' => $db_connection,
            '--class' => MkEntriesCompactSeeder::class
        ]);
        $this->info('Seeding suggestions complete.');
    }
}
