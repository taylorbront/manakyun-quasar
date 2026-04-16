<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkFieldsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_fields', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid')->index();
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
        Schema::dropIfExists('mk_fields');
    }
}
