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
        Schema::create('google_identities', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id')->nullable()->default(null);
            $table->foreign('user_id')->references('id')->on('users');
            $table->string('email')->nullable()->unique();
            $table->string('email_verified')->tinyInteger()->nullable();
            $table->string('token_created_at');
            $table->string('token_expires_at');
            $table->string('name')->nullable(true);
            $table->string('given_name')->nullable(true);
            $table->string('family_name')->nullable(true);
            $table->string('picture_url')->nullable(true);
            $table->string('google_id')->nullable(false);
            $table->unique(['google_id', 'email']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('google_identities');
    }
};
