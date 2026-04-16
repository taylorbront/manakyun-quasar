<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Helpers\StringHelpers;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
        $migrationsPath = StringHelpers::normalizePathSeperators(database_path('migrations'), true);
        $directories = glob($migrationsPath.'/*', GLOB_ONLYDIR);
        foreach($directories as &$directory) {
            $directory = StringHelpers::normalizePathSeperators($directory, true);
        }
        $paths = array_merge([$migrationsPath], $directories);

        $this->loadMigrationsFrom($paths);

        Password::defaults(function () {
            return Password::min(6)->max(24)->letters()->numbers();
        });
    }
}
