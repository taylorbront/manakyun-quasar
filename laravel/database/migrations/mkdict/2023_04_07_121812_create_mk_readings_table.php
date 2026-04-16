<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkReadingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_readings', function (Blueprint $table) {
            $table->unsignedMediumInteger('reading_uid');
            $table->unsignedMediumInteger('entry_uid')->index();
            $table->string('binary_raw');
            $table->string('binary_normalized');
            $table->string('binary_reduced')->index();
            $table->tinyInteger('priority');
            $table->boolean('no_kanji');
            $table->primary('reading_uid');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_readings');
    }
}
