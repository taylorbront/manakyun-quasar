<?php

/*  Installation Instructions
 *  Run this script after doing the following:
 *
 *  1) Installs db (local only)
 *  2) Creates user data dir (local and production)
 */

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Role;
use App\Models\Subscription;
use App\Models\Liebiao;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\QueryException;
use App\MKDict\FileResource\FileInfo;
use App\MKDict\FileResource\GZFileResource;
use App\MKDict\DTD\DTD;
use App\MKDict\v1\XML\JMDictParser;
use App\MKDict\v1\Database\JMDictDB;
use App\MKDict\Logger\ImportLogger;
use App\Helpers\StringHelpers;
use Database\Seeders\Manakyun\DatabaseSeeder;
use Illuminate\Support\Facades\Schema;

class Install extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:install
                                {--r : (refresh) run uninstall before this command}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Installs the Manakyun backend API.';

    /**
     * True if environment is local
     *
     * @var bool
     */
    protected $isLocal;

    /**
     * The JMDict XML file
     *
     * @var GZFileResource
     */
    protected $jmdict_file;

    /**
     * The parsed dtd of the JMDict XML file
     *
     * @var DTD
     */
    protected $dtd;

    /**
     * The JMDict parser
     *
     * @var DictionaryParser
     */
    protected $parser;

    /**
     * The JMDict Logger
     *
     * @var ImportLogger
     */
    protected ImportLogger $logger;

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
     */
    public function handle()
    {
        $installSuccess = $this->doInstall();

        if($installSuccess) {
            $this->info('Manakyun installation complete');
            return 0;
        } else {
            $this->error('Installation failed.');
            return 1;
        }
    }

    /**
     * Performs the installation
     *
     * @return void
     */
    public function doInstall(): bool
    {
        /*
        $nodeModulesPath = StringHelpers::makePath([dirname(base_path()), 'node_modules']);
        if(!file_exists($nodeModulesPath)) {
            $this->error("JS Node modules not found. Run npm insall before installing Laravel.");
            return false;
        }
        */

        if(!$this->confirm("Makayun database and user data will be permenantly erased. Do you want to continue?")) {
            return false;
        }

        $this->info('Installing manakyun...');
        $this->call('config:clear');
        $this->call('config:cache');

        $db_connection = config('database.default');
        $db_name = config("database.connections[$db_connection]['database']");
        $adminEmail = env('ADMIN_EMAIL');

        if(empty($adminEmail)) {
            $this->error("ADMIN_EMAIL not provided in .env file");
            return false;
        }

        $this->call('manakyun:uninstall', [
            '--force' => 1
        ]);

        /*
        if($this->doesDBExist()) {
            $this->error("Database '$dbName' already exists");
            return false;
        }
        */

        if($this->doesUserDataExist()) {
            $this->error("User data exists. Cannot overwrite existing user data.");
            return false;
        }

        if(!$this->doesDBExist($db_name)) {
            $this->error("Database'$db_name' does not exist. Please create it before installing Manakyun.");
            return false;
        }

        //$this->call("migrate:reset --database=$db_connection");
        //$this->installDB();

        $this->createUserDataDir();
        if($this->doesUserDataExist()) {
            $this->error("Could not create user data dir.");
            return false;
        }

        Schema::disableForeignKeyConstraints();
        $this->call("migrate", [
            '--database' => $db_connection,
            '--path' => StringHelpers::normalizePathSeperators('database\migrations\manakyun')
        ]);
        Schema::enableForeignKeyConstraints();

        $this->call("db:seed", [
            '--database' => $db_connection,
            '--class' => DatabaseSeeder::class
        ]);

        $this->call('manakyun:createUser', [
            'email' => env('ADMIN_EMAIL'),
            'role' => Role::ADMIN,
            '--subscription_package' => [Subscription::PACKAGE_1, Subscription::PACKAGE_2],
        ]);

        $this->call('manakyun:createUser', [
            'email' => "package1user@gmail.com",
            'role' => Role::USER,
            '--subscription_package' => [Subscription::PACKAGE_1],
            'password' => '1234'
        ]);

        $this->call('manakyun:createUser', [
            'email' => "freeuser@gmail.com",
            'role' => Role::USER,
            'password' => '1234'
        ]);

        if($this->call('storage:link') > 0) {
            $this->error("Could not create storage link");
            return false;
        }


        $this->call('manakyun:clearCache');
        $this->call('manakyun:exportAppData');
        //$this->call('schedule:work');
        $this->call('queue:clear');
        $this->call('queue:restart');

        $this->info('Preparing kuromoji data files');
        $this->prepareKuromojiDictionaries();

        //$this->call('manakyun:installDictionary');

        //TODO delete temp files

        return true;
    }

    /**
     * Copy kuromoji dict files to a public dir
     *
     * @return void
     */
    private function prepareKuromojiDictionaries()
    {
        $nodeModulesPath = StringHelpers::makePath([dirname(base_path()), 'node_modules']);
        if(!file_exists($nodeModulesPath)) {
            $this->warn("Kuromoji dictionaries not copied");
            return false;
        }

        $kuromojiDict = StringHelpers::makePath([dirname(base_path()), 'node_modules', 'kuromoji', 'dict']);
        $destinationFolder = StringHelpers::normalizePathSeperators(storage_path('app/public/data'));
        if(!file_exists($destinationFolder)) {
            Storage::makeDirectory('public/data');
        }
        $dicts = scandir($kuromojiDict);
        foreach($dicts as $dictFile) {
            if($dictFile === '.' || $dictFile === '..') {continue;}
            $dictSourceFile = StringHelpers::makePath([dirname(base_path()), 'node_modules', 'kuromoji', 'dict', $dictFile]);
            $dictDestinationFile = StringHelpers::makePath([$destinationFolder, $dictFile]);
            copy($dictSourceFile, $dictDestinationFile);
        }
    }


    /**
     * Aborts the init process if db already exists
     *
     * @return void
     */
    public function doesDBExist($dbName): bool
    {
        $query = "SHOW DATABASES LIKE '$dbName';";
        try {
            DB::statement($query);
        } catch(QueryException $e) {
            return false;
        }
        return true;
    }

    /**
     * Creates user data dir
     *
     * @return void
     */
    public function createUserDataDir(): bool
    {
        return Storage::makeDirectory(config('user.user_storage_path'));
    }

    /**
     * Checks if user data dir already exists
     *
     * @return void
     */
    public function doesUserDataExist(): bool
    {
        $files = Storage::directories(config('user.user_storage_path'));
        return count($files) > 0 ? true : false;
    }

    /**
     * Aborts the init process if prerequisites are not met (db seed etc.).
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
        return true;
    }



    /**
     * Install the database.
     *
     * @return void
     */
    /*
    public function installDB(): bool
    {
        $schemaName = env('DB_DATABASE');
        $charset = config('database.connections.mysql.charset');
        $collation = config('database.connections.mysql.collation');
        $query = "CREATE DATABASE IF NOT EXISTS $schemaName CHARACTER SET $charset COLLATE $collation;";
        return DB::connection('dev')->statement($query);
    }
    */
}
