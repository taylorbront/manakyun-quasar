<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Role;
use App\Models\Subscription;
use App\Models\Liebiao;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Storage;
use Illuminate\Database\QueryException;
use App\MKDict\FileResource\FileInfo;
use App\MKDict\FileResource\GZFileResource;
use App\MKDict\DTD\DTD;
use App\MKDict\v1\XML\JMDictParser;
use App\MKDict\v1\Database\JMDictDB;
use App\MKDict\Logger\ImportLogger;
use App\Helpers\StringHelpers;
use Database\Seeders\MKDict\DatabaseSeeder as DatabaseSeeder;
use Database\Seeders\MKDict\MkEntitiesSeeder as MkEntitiesSeeder;
use Database\Seeders\MKDict\PostagSeeder as PostagSeeder;

class InstallDictionary extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:installDictionary
                                {--connection= : Database connection to use}
                                {--dict_version= : The dictionary folder to use}
                                {--patched : Install dictionary from the patched folder}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Installs dictionary. Ensure that dictionary is downloaded first.';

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
    }

    /**
     *  Relative path to folder containing dictionary file
     *
     * @var string
     */
    protected $dictionary_path;

    /**
     * Relative path to dictionary file
     *
     * @var string
     */
    protected $dictionary_file;

    /**
     * Relative path to dictionary file
     *
     * @var string
     */
    protected $db_connection;

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $dict_confirm = $this->confirm("Do you want to install the dictionary?");
        $this->db_connection = $this->option('connection') ?? '';
        $db_version = $this->option('dict_version') ?? config('mkdict.version');
        $patched = (bool) $this->option('patched') ?? 0;

        if (!$patched && Storage::exists(StringHelpers::makePath([config('mkdict.dictionary_dir'), "v$db_version", 'patched']))) {
            $patched = (bool) $this->confirm('A patched folder was detected. Do you want to install from the \'patched\' folder? Type \'yes\' or \'y\'.');
        }

        $dictionary_folder = $patched ? 'patched' : 'original';

        $this->dictionary_path = StringHelpers::makePath([config('mkdict.dictionary_dir'), "v$db_version", $dictionary_folder]);
        $this->dictionary_file = StringHelpers::makePath([$this->dictionary_path, config('mkdict.JMDict_filename')]);

        if (!Storage::exists($this->dictionary_file)) {
            $this->error("No dictionary found at '$this->dictionary_file'");
            return 1;
        }

        Config::set('seeder_db_connection', $this->db_connection);
        Config::set('jmdict_db_connection', $this->db_connection); // db connection that jmdict internals use

        if( $dict_confirm ) {
            if (empty($this->db_connection)) {
                $this->error('Database connection not found');
                return 1;
            }

            $this->call("migrate:reset",[
                "--database" => $this->db_connection,
                '--path' => StringHelpers::makePath(['database','migrations','mkdict'])
            ]);

            $this->call("migrate", [
                '--database' => $this->db_connection,
                '--path' => StringHelpers::makePath(['database','migrations','mkdict'])
            ]);

            $log_dir = config('mkdict.log_dir');
            if (!Storage::exists($log_dir)) {
                Storage::createDirectory($log_dir);
                //mkdir(storage_path($log_dir), 0777, true);
            }
            $tmp_dir = config('mkdict.tmp_dir');
            if (!Storage::exists($tmp_dir)) {
                Storage::createDirectory($tmp_dir);
                // mkdir(storage_path($tmp_dir), 0777, true);
            }

            $this->call("db:seed", [
                '--database' => $this->db_connection, // this argument doesnt work
                '--class' => DatabaseSeeder::class
            ]);

            $parse_dictionary = $this->confirm("Do you want to parse the dictionary?");
            if (!$parse_dictionary) return 0;

            $this->logger = new ImportLogger();

            $this->info('Parsing DTD...');
            $this->parseDTD();
            $this->info('Parsing dictionary. This usually takes 1-2 hours...');
            $this->parseDictionary();
            $this->info('Parsing dictionary complete');

            if ($patched) {
                $seed_suggestions = $this->confirm('Do you want to seed the vocabulary suggestions table?');
                if ($seed_suggestions) {
                    $this->call("manakyun:seedVocabSuggestions", [
                        '--connection' => $this->db_connection
                    ]);
                }
            }
        } else {
            $this->info('Install aborted.');
        }

        return 0;
    }

        /**
     * Install original ditionary
     *
     * @return void
     */
    public function parseDictionary(): bool
    {
        $this->jmdict_file->rewind();

        $jmdict_db = new JMDictDB($this);

        $this->parser = new JMDictParser($this->jmdict_file, $this->dtd, $jmdict_db, $this->logger, $this);

        //the parser passes are the actual parsing functions
        $parser_passes = $this->parser->get_parser_passes();
        foreach($parser_passes as $parser_pass)
        {
            call_user_func(array($this->parser, "$parser_pass"));
        }

        //finally write the log file
        $this->logger->flush();

        return true;
    }

    /**
     * Install original ditionary
     *
     * @return void
     */
    public function parseDTD(): bool
    {
        DB::connection($this->db_connection)->table('mk_meta')->insert([
            'key_value' => 'uid_counter',
            'value' => '0'
        ]);

        $jmdict_sample_gz_finfo = new FileInfo(config('mkdict.JMDict_filename'),  storage_path(StringHelpers::makePath(['app', $this->dictionary_path])));
        $jmdict_sample_gz_finfo->set_mode("rb");
        $this->jmdict_file = new GZFileResource($jmdict_sample_gz_finfo);
        $this->jmdict_file->open();

        $this->jmdict_file->rewind();
        $this->dtd = new DTD($this->jmdict_file, $this);
        $this->dtd->canonicalize();

        return true;
    }
}
