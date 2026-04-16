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
        Schema::create('liebiaos', function (Blueprint $table) {
            $table->id('global_id');
            $table->unsignedInteger('depth');
            $table->json('item');
            $table->unsignedBigInteger('user_id');
            $table->foreign('user_id')->references('id')->on('users');
            $table->unsignedMediumInteger('local_id')->nullable()->default(null);
            $table->unsignedInteger('client_id')->nullable()->default(null);
            //$table->boolean('synced')->default(true);
            $table->foreign('client_id')->references('client_id')->on('clients');
            $table->unsignedBigInteger('touched')->nullable()->default(null); // UTC time created or updated
            $table->unsignedBigInteger('upload_time')->nullable()->default(null); // UTC time pushed to server
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('liebiaos', function (Blueprint $table) {
            $table->dropForeign(['client_id']);
            $table->dropForeign(['user_id']);
        });
        Schema::dropIfExists('liebiaos');
    }
};
