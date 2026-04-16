<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkSenseInfosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_sense_infos', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid')->index();
            $table->string('binary_raw');
            $table->string('binary_normalized');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_sense_infos');
    }
}
