<?php

namespace Database\Seeders\MKDict;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Helpers\StringHelpers;

class MkEntitiesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        require(StringHelpers::normalizePathSeperators(database_path('seeders/data/Entities.php'), true));

        $entities_expanded = [];
        foreach($entities as $entity) {
            $entities_expanded[] = [
                'title_raw' => $entity[0],
                'description_raw' => $entity[1],
                'title' => $entity[2],
                'description' => $entity[3],
            ];
        }

        DB::connection(config('seeder_db_connection'))->table('mk_entities')->insert($entities_expanded);
    }
}
