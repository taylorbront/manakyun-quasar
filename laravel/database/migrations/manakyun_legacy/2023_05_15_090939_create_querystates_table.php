<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateQuerystatesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('querystates', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')->nullable(false);
            $table->char('query_id', 20)->nullable(false);
            $table->unsignedBigInteger('vocabulary_id');
            $table->boolean('selected');
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
            $table->unique(['user_id', 'query_id', 'vocabulary_id']);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('querystates', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
        });
        Schema::dropIfExists('querystates');
    }
}
