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
        Schema::create('captcha_tokens', function (Blueprint $table) {
            $table->id();
            $table->unsignedInteger('client_id')->nullable();
            $table->string('captcha_verify_response');
            $table->string('captcha_token');
            $table->string('captcha_phrase'); // used instead of the raw captcha token
            $table->unsignedBigInteger('created_at'); // UTC time created
            $table->unsignedBigInteger('expires'); // UTC time created
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('captcha_tokens');
    }
};
