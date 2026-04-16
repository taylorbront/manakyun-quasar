<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTagVocabularyTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('tag_vocabulary', function (Blueprint $table) {
            $table->unsignedBigInteger('tag_id');
            $table->unsignedBigInteger('vocabulary_id');
            $table->unique(['vocabulary_id', 'tag_id']);
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
            $table->foreign('tag_id')->references('id')->on('tags');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('tag_vocabulary', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
            $table->dropForeign(['tag_id']);
        });
        Schema::dropIfExists('tag_vocabulary');
    }
}
