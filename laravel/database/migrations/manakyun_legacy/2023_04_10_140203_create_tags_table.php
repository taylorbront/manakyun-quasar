<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTagsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('tags', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string("title", 250);
            $table->string("title_searchable", 250)->index();
            $table->unsignedMediumInteger('vocabulary_count')->default(0);
            $table->unique(['user_id', 'title_searchable']);
            $table->string("description", 1000)->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            $table->unsignedMediumInteger('local_id')->nullable()->default(null);
            $table->unsignedInteger('client_id')->nullable()->default(null);
            $table->boolean('synced')->default(true);
            $table->foreign('client_id')->references('client_id')->on('clients');
            $table->unsignedBigInteger('touched')->nullable()->default(null); // UTC time created or updated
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
        Schema::table('tags', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropForeign(['client_id']);
        });
        Schema::dropIfExists('tags');
    }
}
