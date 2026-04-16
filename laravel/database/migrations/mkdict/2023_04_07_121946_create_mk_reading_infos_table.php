<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkReadingInfosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_reading_infos', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('reading_uid')->index();
            $table->string('binary_raw');
            $table->unsignedTinyInteger('entity_id')->index();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_reading_infos');
    }
}
