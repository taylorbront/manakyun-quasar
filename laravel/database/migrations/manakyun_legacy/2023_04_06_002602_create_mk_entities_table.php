<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateMKEntitiesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('mk_entities', function (Blueprint $table) {
            $table->tinyIncrements('id');
            $table->string("title_raw")->collation('utf8_bin')->unique();
            $table->string("description_raw");
            $table->string("title")->collation('utf8_bin')->unique();
            $table->string("description");
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('mk_entities');
    }
}
