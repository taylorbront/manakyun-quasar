<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\DictionaryController as DictionaryController;

class Dictionary extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:dictionary {word : keywords to match} {entry_uid? : entry_uid of dictionary item}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Look up items in dictionary';

    /** @var DictionaryController $dictionaryController */
    protected $dictionaryController;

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
        $word = $this->argument('word');
        $query_data = [
            'query_params' => [
                'page' => '0',
                'page_size' => '10',
                'order' => 'desc',
                'search_mode' => 'like'
            ],
            'jpText' => $word,
        ];

        $entry_uid = $this->argument('entry_uid');
        if($entry_uid) {
            $query_data['entry_uid'] = $entry_uid;
        }

        $this->dictionaryController = resolve(DictionaryController::class);
        $matches = $this->dictionaryController->queryDictionary($query_data);

        $this->info(print_r($matches, true));

        return Command::SUCCESS;
    }
}
