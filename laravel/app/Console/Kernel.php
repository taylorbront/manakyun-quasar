<?php

namespace App\Console;

use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;
use Illuminate\Support\Facades\Log;

class Kernel extends ConsoleKernel
{
    /**
     * The Artisan commands provided by your application.
     *s
     * @var array
     */
    protected $commands = [
        //
    ];

    /**
     * Define the application's command schedule.
     *
     * @param  \Illuminate\Console\Scheduling\Schedule  $schedule
     * @return void
     */
    protected function schedule(Schedule $schedule)
    {
        // no longer used in Laravel 11.x
        //Log::info('scheduler called!');
        //$schedule->command('queue:work');
        //$schedule->command('queue:work')->withoutOverlapping();
        //$schedule->command('reverb:start')->withoutOverlapping();
        //$schedule->command('queue:work')->withoutOverlapping()->runInBackground();
        //$schedule->command('manakyun:helloWorld')->withoutOverlapping()->runInBackground();
    }

    /**
     * Register the commands for the application.
     *
     * @return void
     */
    protected function commands()
    {
        $this->load(__DIR__.'/Commands');

        require base_path('routes/console.php');
    }
}
