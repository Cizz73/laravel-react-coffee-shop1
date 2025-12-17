<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SizeCoffeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('size_coffees')->insert([
            ['name' => 'Small', 'ml' => 250, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Medium', 'ml' => 350, 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Large', 'ml' => 500, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
