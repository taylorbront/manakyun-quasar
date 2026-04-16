<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkXrefsRawTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_xrefs_raw', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('sense_uid');
            $table->string('binary_raw');
            $table->index('sense_uid');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_xrefs_raw');
    }
}
