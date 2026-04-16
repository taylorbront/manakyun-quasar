<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\UserSettings;

class CreateUserSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        //user settings defer to the client for default values. server is not aware of defaults
        Schema::create('user_settings', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
/*             $table->boolean('darkMode')->nullable();
            $table->string('jpFontSize')->nullable();
            $table->string('jpFontFamily')->nullable();
            $table->string('rubyMode')->nullable();
            $table->boolean('syncMode')->default(true);
            $table->dateTime('lastSettingsUpdate')->nullable();
            $table->foreign('user_id')->references('id')->on('users')->unique(); */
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
        Schema::dropIfExists('user_settings');
    }
}
