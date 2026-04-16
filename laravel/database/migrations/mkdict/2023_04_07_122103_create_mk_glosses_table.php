<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkGlossesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_glosses', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid')->index();
            $table->string('binary_raw', 512);
            $table->string('binary_normalized', 512);
            $table->string('binary_reduced', 512)->index();
            $table->string('gloss_type')->nullable();
            $table->string('lang')->nullable();
            $table->string('gender')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_glosses');
    }
}
