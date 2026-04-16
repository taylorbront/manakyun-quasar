<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateQueryinfosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('queryinfos', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->unsignedBigInteger('user_id')->nullable(false);
            $table->char('query_id', 20);
            $table->dateTime('expires');
            $table->boolean('has_selection')->default(false);
            //$table->binary('query_params');
            $table->unsignedMediumInteger('results_count')->default(0);
            $table->foreign('user_id')->references('id')->on('users');
            $table->unique(['user_id', 'query_id']);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('queryinfos', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
        });
        Schema::dropIfExists('queryinfos');
    }
}
