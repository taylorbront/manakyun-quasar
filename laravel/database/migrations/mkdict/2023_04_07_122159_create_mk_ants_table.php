<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkAntsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_ants', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid')->index();
            $table->unsignedMediumInteger('t_sense_uid')->nullable();
            $table->unsignedMediumInteger('t_kanji_uid')->nullable();
            $table->unsignedMediumInteger('t_reading_uid')->nullable();
            $table->string('binary_raw');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_ants');
    }
}
