<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLiebiaoVocabularyTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('liebiao_vocabulary', function (Blueprint $table) {
            $table->unsignedBigInteger('liebiao_id');
            $table->unsignedBigInteger('vocabulary_id');
            $table->unique(['vocabulary_id', 'liebiao_id']);
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
            $table->foreign('liebiao_id')->references('id')->on('liebiaos');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('liebiao_vocabulary', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
            $table->dropForeign(['liebiao_id']);
        });
        Schema::dropIfExists('liebiao_vocabulary');
    }
}
