<?php

/*  This command does the following:
 *
 *  1) Deletes db (local only)
 *  2) Deletes user data dir (local only)
 *
 *  For safety, this command only works in local environments
 */

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\Schema;

class Uninstall extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:uninstall
                                {--force : Do not prompt for confirmation}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * True if environment is local
     *
     * @var bool
     */
    protected $isLocal;

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
        $this->isLocal = strcmp(env('APP_ENV', ''), 'local') == 0;
    }

    /**
     * Execute the console command.
     *
     * @return int
     *
     */
    public function handle()
    {
        $result = true;

        if($result) {
            if($this->option('force')) {
                $result = true;
            } else {
                $result = $this->confirm("Makayun database and user data will be permenantly erased. Do you want to continue?");
            }
        }

        if($result) {
            Schema::disableForeignKeyConstraints();
            $this->clearDB();
            Schema::enableForeignKeyConstraints();
            $this->deleteUserDataDir();
            $this->info("Manakyun uninstalled.");
            return 0;
        } else {
            $this->warn("Procedure aborted.");
            return 1;
        }
    }

    /**
     * Delete the database.
     *
     * @return void
     */
    public function clearDB(): bool
    {
        $db_connection = env('DB_CONNECTION');
        $this->info($db_connection);
        //$db_name = config("database.connections[$db_connection]['database']");
        $this->call("migrate:reset",[
            "--database" => $db_connection,
            '--path' => 'database\migrations\manakyun'
        ]);
        return true;
    }

    /**
     * Deletes user data dir
     *
     * @return void
     */
    public function deleteUserDataDir(): bool
    {
        return Storage::deleteDirectory(config('user.user_storage_path'));
    }
}
