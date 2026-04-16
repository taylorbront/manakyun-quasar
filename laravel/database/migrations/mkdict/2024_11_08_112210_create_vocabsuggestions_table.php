<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateVocabsuggestionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_searchterms_kanjis', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('entry_uid');
            $table->unsignedMediumInteger('kanji_uid')->index();
            $table->string('binary_reduced')->index();
            $table->string('furiganas', 2000);
            $table->tinyInteger('priority');
            $table->unique(['kanji_uid', 'entry_uid']);
        });
        Schema::create('mk_searchterms_readings', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('entry_uid');
            $table->unsignedMediumInteger('reading_uid')->index();
            $table->string('binary_reduced')->index();
            $table->string('furiganas', 2000)->nullable();
            $table->tinyInteger('priority');
            $table->unique(['reading_uid', 'entry_uid']);
        });
        Schema::create('mk_kanjis_vocabsuggestions', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('entry_uid');
            $table->unsignedMediumInteger('kanji_uid');
            $table->unsignedMediumInteger('sense_uid');
        });
        Schema::create('mk_readings_vocabsuggestions', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('entry_uid');
            $table->unsignedMediumInteger('reading_uid');
            $table->unsignedMediumInteger('sense_uid');
        });
        Schema::create('mk_vocabsuggestions', function (Blueprint $table) {
            $table->id();
            $table->unsignedMediumInteger('entry_uid');
            $table->unsignedMediumInteger('sense_uid')->unique()->index();
            $table->string('suggestion', 2000);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_searchterms_kanjis');
        Schema::dropIfExists('mk_searchterms_readings');
        Schema::dropIfExists('mk_kanjis_vocabsuggestions');
        Schema::dropIfExists('mk_readings_vocabsuggestions');
        Schema::dropIfExists('mk_vocabsuggestions');
    }
}
