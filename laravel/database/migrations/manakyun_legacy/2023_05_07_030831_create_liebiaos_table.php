<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLiebiaosTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('liebiaos', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('parent_id')->nullable();
            $table->string('title', 250);
            $table->string('title_searchable', 250)->index();
            $table->string('description', 1000)->default('');
            $table->unsignedMediumInteger('vocabulary_count')->default(0);
            $table->boolean('do_quiz')->default(true);
            $table->unsignedSmallInteger('total_quizzed')->default(0);
            $table->dateTime('last_quizzed')->nullable()->default(null);
            $table->unsignedMediumInteger('lft');
            $table->unsignedMediumInteger('rgt');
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
        Schema::table('liebiaos', function (Blueprint $table) {
            $table->dropForeign(['client_id']);
            $table->dropForeign(['user_id']);
        });
        Schema::dropIfExists('liebiaos');
    }
}
