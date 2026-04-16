<?php

namespace Database\Seeders\Manakyun;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class MkEntitiesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        require(database_path('seeders/data/Entities.php'));

        $entities_expanded = [];
        foreach($entities as $entity) {
            $entities_expanded[] = [
                'title_raw' => $entity[0],
                'description_raw' => $entity[1],
                'title' => $entity[2],
                'description' => $entity[3],
            ];
        }

        DB::table('mk_entities')->insert($entities_expanded);
    }
}
