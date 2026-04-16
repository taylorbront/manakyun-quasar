<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class DownloadDictionary extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:downloadDictionary';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Will download and import newest version of JMDict from EDRDG servers. Import will fail if DTD has changed. The original dictionary will be replaced by the downloaded dictionary.';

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
        return Command::SUCCESS;
    }

    /**
     * Download dictionary file
     *
     * @return void
     */
    protected function download_jmdict()
    {
        global $options, $config;

        $jmdict_remote_finfo = new FileInfo();
        $jmdict_remote_finfo->set_url(new Url("$config[EDRDG_domain]/$config[EDRDG_path]/$config[JMDict_filename]"));
        $jmdict_remote_finfo->set_mode("rb");
        /*
        $jmdict_remote_finfo->set_stream_context(array(
            'http' => array(
                    'method'    =>  'GET',
                    'follow_location'   =>  0,
                    'timeout'   =>  120,
            )
        ));
        */
        //$jmdict_remote_file = new GZFileResource($jmdict_remote_finfo);
        $jmdict_remote_file = new ByteStreamFileResource($jmdict_remote_finfo);
        $jmdict_remote_file->open();

        //create the local binary file we're going to write the downloaded bytes into
        $jmdict_local_finfo = new FileInfo(Security::weak_random_string(10) . '_' . time() . '.gz', $config['data_dir']);
        $jmdict_local_finfo->set_mode('wb');
        $jmdict_local_file = new ByteStreamFileResource($jmdict_local_finfo);
        $jmdict_local_file->open();

        $jmdict_local_file->download_from($jmdict_remote_file);
        $jmdict_local_file->rewind();

        //todo create a write lock
        $jmdict_local_finfo->set_mode("rb");
        $this->jmdict_file = new GZFileResource($jmdict_local_finfo);
        $this->jmdict_file->open();
    }
}
