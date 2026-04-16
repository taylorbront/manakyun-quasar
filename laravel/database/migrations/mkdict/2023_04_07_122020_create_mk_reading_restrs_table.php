<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkReadingRestrsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_reading_restrs', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('kanji_uid')->index();
            $table->unsignedMediumInteger('reading_uid')->index();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_reading_restrs');
    }
}
