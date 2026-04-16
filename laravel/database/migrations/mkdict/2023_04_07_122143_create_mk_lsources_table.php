<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkLsourcesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_lsources', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid')->index();
            $table->char('lang', 3);
            $table->enum('type', ['full', 'part']);
            $table->boolean('wasei')->default(false);
            $table->string('binary_normalized');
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
        Schema::dropIfExists('mk_lsources');
    }
}
