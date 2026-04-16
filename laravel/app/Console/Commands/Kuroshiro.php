<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Symfony\Component\Process\Exception\ProcessFailedException;
use Symfony\Component\Process\Process;

class Kuroshiro extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:kuroshiro
                                {--action=furiganafy : furiganafy or lemmatize}
                                {--furiganaType=hiragana : the furigana type if furiganafying, either hiragana or katakana}
                                {jpText : Japanese text to analyze}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Tokenize japaese text';

    protected $furiganafy_file = '';
    protected $lemmatize_file = '';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->furiganafy_file = dirname(base_path()) . "\\nlp_utils\\furiganafy.js";
        $this->lemmatize_file = dirname(base_path()) . "\\nlp_utils\\lemmatize.js";
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        //$this->info($this->kuromoji_file);
        $jpText = $this->argument('jpText');
        $furiganaType = $this->option('furiganaType');
        $action = $this->option('action');
        $process = null;
        switch($action) {
            case 'furiganafy':
                $process = new Process(['node', "{$this->furiganafy_file}", $jpText, $furiganaType]);
                break;
            case 'lemmatize':
                $process = new Process(['node', "{$this->lemmatize_file}", $jpText]);
                break;
        }
        if(empty($process)) {
            $this->error('Could not create process');
            return 0;
        }
        $process->run();

        // executes after the command finishes
        if (!$process->isSuccessful()) {
            throw new ProcessFailedException($process);
        }

        $this->info($process->getOutput());
        return 0;
    }
}
