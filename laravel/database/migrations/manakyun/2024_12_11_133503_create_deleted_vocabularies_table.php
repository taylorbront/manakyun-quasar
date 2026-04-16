<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDeletedVocabulariesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('deleted_vocabularies', function (Blueprint $table) {
            $table->id('global_id');
            $table->unsignedInteger('client_id');
            $table->unsignedMediumInteger('local_id');
            $table->foreign('client_id')->references('client_id')->on('clients');
            $table->unsignedBigInteger('user_id');
            $table->foreign('user_id')->references('id')->on('users');
            $table->unsignedBigInteger('deleted_at'); // UTC time created or updated
            $table->unsignedBigInteger('upload_time')->nullable()->default(null); // UTC time pushed to server
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('deleted_vocabularies', function (Blueprint $table) {
            $table->dropForeign(['client_id']);
        });
        Schema::dropIfExists('deleted_vocabularies');
    }
}
