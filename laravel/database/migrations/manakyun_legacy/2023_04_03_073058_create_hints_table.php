<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHintsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('hints', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('vocabulary_id');
            $table->string('text_raw', 1000);
            $table->string('text_searchable', 1000)->index();
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('hints', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
        });
        Schema::dropIfExists('hints');
    }
}
