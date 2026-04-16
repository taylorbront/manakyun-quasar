<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMkSearchTerms extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
/*         Schema::create('mk_search_terms_kanjis_readings', function (Blueprint $table) {
            $table->collation = 'utf8mb4_general_ci';
            $table->mediumInteger('entry_uid');
            $table->index('entry_uid');
            $table->mediumInteger('reading_uid');
            $table->mediumInteger('kanji_uid');
            $table->string('binary_raw', 512);
            $table->string('binary_normalized', 512);
            $table->index('binary_normalized');
            $table->tinyInteger('priority')->unsigned()->defualt(0);
        });
        Schema::create('mk_search_terms_readings', function (Blueprint $table) {
            $table->collation = 'utf8mb4_general_ci';
            $table->mediumInteger('entry_uid');
            $table->index('entry_uid');
            $table->mediumInteger('reading_uid');
            $table->string('binary_raw', 512);
            $table->string('binary_normalized', 512);
            $table->index('binary_normalized');
            $table->tinyInteger('priority')->unsigned()->defualt(0);
        });
        Schema::create('mk_search_terms_kanjis', function (Blueprint $table) {
            $table->collation = 'utf8mb4_general_ci';
            $table->mediumInteger('entry_uid');
            $table->index('entry_uid');
            $table->mediumInteger('kanji_uid');
            $table->string('binary_raw', 512);
            $table->string('binary_normalized', 512);
            $table->index('binary_normalized');
            $table->tinyInteger('priority')->unsigned()->defualt(0);
        });
        Schema::create('mk_search_terms_glosses', function (Blueprint $table) {
            $table->collation = 'utf8mb4_general_ci';
            $table->mediumInteger('entry_uid');
            $table->index('entry_uid');
            $table->mediumInteger('sense_uid');
            $table->mediumInteger('gloss_uid');
            $table->string('binary_raw', 512);
            $table->index('binary_normalized');
            $table->string('binary_normalized', 512);
        }); */
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
/*         Schema::dropIfExists('mk_search_terms_kanjis_readings');
        Schema::dropIfExists('mk_search_terms_readings');
        Schema::dropIfExists('mk_search_terms_kanjis');
        Schema::dropIfExists('mk_search_terms_glosses'); */
    }
}
