<?php

namespace Database\Seeders\Manakyun;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Helpers\StringHelpers;

class PostagSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        require(database_path('seeders/data/Postags.php'));

        $postags_expanded = [];
        foreach($postags as $postag) {
            $postags_expanded[] = [
                'title_raw' => $postag[0],
                'description_raw' => $postag[1],
                'title' => $postag[2],
                'category' => $postag[3],
            ];
        }

        DB::table('postags')->insert($postags_expanded);
    }
}
