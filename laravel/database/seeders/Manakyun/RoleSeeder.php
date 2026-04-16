<?php

namespace Database\Seeders\Manakyun;

use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Role::create([
            'name' => Role::ADMIN,
            'description' => 'Administrators'
        ]);
        Role::create([
            'name' => Role::USER,
            'description' => 'Registered users'
        ]);
        Role::create([
            'name' => Role::TESTER,
            'description' => 'App tester'
        ]);
    }
}
