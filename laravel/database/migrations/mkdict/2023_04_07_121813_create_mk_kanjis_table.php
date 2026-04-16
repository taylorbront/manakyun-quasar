<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkKanjisTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_kanjis', function (Blueprint $table) {
            $table->unsignedMediumInteger('entry_uid')->index();
            $table->unsignedMediumInteger('kanji_uid');
            $table->string('binary_raw');
            $table->string('binary_normalized');
            $table->string('binary_reduced')->index();
            $table->tinyInteger('priority');
            $table->primary('kanji_uid');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_kanjis');
    }
}
