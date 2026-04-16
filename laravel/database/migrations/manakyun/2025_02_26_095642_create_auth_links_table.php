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
        Schema::create('auth_links', function (Blueprint $table) {
            $table->id();
            $table->enum('auth_type', ['signup', 'signin', 'reset_password']);
            $table->unsignedInteger('client_id')->nullable();
            $table->string('link_token');
            $table->string('secret');
            $table->string('link_id');
            $table->string('email');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users');
            //$table->foreign('client_id')->references('client_id')->on('clients');
            $table->tinyInteger('visited')->default(0);
            $table->tinyInteger('used')->default(0);
            $table->unsignedBigInteger('created_at'); // UTC time created
            $table->unsignedBigInteger('expires'); // UTC time created
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('auth_links');
    }
};
