<?php

namespace Database\Seeders\MKDict;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        $this->call(MkEntitiesSeeder::class);
        $this->call(PostagSeeder::class);
        //$this->call(SuggestionsSeeder2::class);
    }
}
