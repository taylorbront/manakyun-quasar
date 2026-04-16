<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class ClearCache extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:clearCache';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Clears all the damn and various caches.';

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
        $this->call("config:clear");
        $this->call("cache:clear");
        $this->call("config:cache");
        $this->call("route:cache");
        $this->call("route:clear");
        $this->call('schedule:clear-cache');
        // restarting the queue worker seems to kill it...
        $this->call('queue:clear');
        $this->call('queue:restart');
        //$this->call('schedule:clear-cache');
        return Command::SUCCESS;
    }
}
