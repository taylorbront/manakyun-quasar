<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateExamplesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('examples', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('vocabulary_id');
            $table->string('text_raw', 500); //including furigana
            $table->string('text_searchable_kanji_only', 800)->index();
            $table->string('text_searchable_kana_only', 800)->index();
            $table->string('translation_raw', 500)->default('');
            $table->string('translation_searchable', 500)->default('')->index();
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
        Schema::table('examples', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
        });
        Schema::dropIfExists('examples');
    }
}
