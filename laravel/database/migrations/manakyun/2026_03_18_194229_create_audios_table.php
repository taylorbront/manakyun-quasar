<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('audios', function (Blueprint $table) {
            $table->id();
            $table->char('file_name', 255);
            $table->char('original_name', 255);
            $table->char('extension', 100);
            $table->unsignedBigInteger('user_id');
            $table->foreign('user_id')->references('id')->on('users');
            $table->unsignedMediumInteger('local_id')->nullable()->default(null);
            $table->unsignedInteger('client_id')->nullable()->default(null);
            $table->foreign('client_id')->references('client_id')->on('clients');
            $table->unsignedBigInteger('global_id');
            $table->foreign('global_id')->references('global_id')->on('vocabularies');
            $table->unsignedBigInteger('touched')->nullable()->default(null); // UTC time created or updated
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('audios', function (Blueprint $table) {
            $table->dropForeign(['global_id']);
            $table->dropForeign(['user_id']);
        });
        Schema::dropIfExists('audios');
    }
};
