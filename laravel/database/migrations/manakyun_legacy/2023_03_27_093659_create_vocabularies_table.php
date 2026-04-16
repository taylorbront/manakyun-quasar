<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Vocabulary;

class CreateVocabulariesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('vocabularies', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->enum('status', Vocabulary::VOCABULARY_STATUSES)->default(Vocabulary::STATUS_UNFAMILIAR);
            $table->dateTime('last_quiz')->nullable()->default(null);
            $table->dateTime('next_quiz')->nullable()->default(null);
            $table->dateTime('quiz_blocked')->nullable()->default(null);
            $table->unsignedMediumInteger('total_quizzed')->default(0);
            $table->unsignedMediumInteger('total_right')->default(0);
            $table->unsignedTinyInteger('difficulty')->default(0);
            $table->boolean('word')->default(true);
            $table->boolean('last_quiz_verdict')->nullable()->default(null);
            $table->boolean('no_quiz')->default(false);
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
        Schema::table('vocabularies', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropForeign(['client_id']);
        });
        Schema::dropIfExists('vocabularies');
    }
}
