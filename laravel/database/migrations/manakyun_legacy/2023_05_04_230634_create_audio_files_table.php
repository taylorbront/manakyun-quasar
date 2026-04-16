<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAudioFilesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('audio_files', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('vocabulary_id');
            $table->char('file_name', 255);
            $table->char('original_name', 255);
            $table->char('extension', 100);
            //$table->unsignedInteger('size');
            $table->foreign('vocabulary_id')->references('id')->on('vocabularies');
            $table->foreign('user_id')->references('id')->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('audio_files', function (Blueprint $table) {
            $table->dropForeign(['vocabulary_id']);
            $table->dropForeign(['user_id']);
        });
        Schema::dropIfExists('audio_files');
    }
}
