<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHeadsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('heads', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('vocabulary_id');
            $table->string('text_raw', 500)->default(''); // {感染:かんせん}がみられる{市民:しみん}
            $table->string('text_searchable_kanji_only', 500)->index(); // 感染がみられる市民
            $table->string('text_searchable_kana_only', 500)->index(); // かんせんがみられるしみん
            $table->boolean('variant')->default(false);
            //$table->boolean('yomikata')->default(false); //dont need this?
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
        Schema::table('heads', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
        });
        Schema::dropIfExists('heads');
    }
}
