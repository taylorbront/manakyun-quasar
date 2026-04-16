<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkSensesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_senses', function (Blueprint $table) {
            $table->unsignedMediumInteger('entry_uid')->index();
            $table->unsignedMediumInteger('sense_uid');
            $table->unsignedTinyInteger('sense_index');
            $table->primary('sense_uid');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_senses');
    }
}
