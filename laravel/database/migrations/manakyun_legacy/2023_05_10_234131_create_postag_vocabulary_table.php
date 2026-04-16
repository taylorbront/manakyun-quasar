<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePostagVocabularyTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('postag_vocabulary', function (Blueprint $table) {
            $table->unsignedSmallInteger('postag_id');
            $table->unsignedBigInteger('vocabulary_id');
            $table->unique(['vocabulary_id', 'postag_id']);
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
            $table->foreign('postag_id')->references('id')->on('postags');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('postag_vocabulary', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
            $table->dropForeign(['postag_id']);
        });
        Schema::dropIfExists('postag_vocabulary');
    }
}
