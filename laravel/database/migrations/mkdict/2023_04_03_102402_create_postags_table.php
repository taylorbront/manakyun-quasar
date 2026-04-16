<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Postag;

class CreatePostagsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('postags', function (Blueprint $table) {
            $table->smallIncrements('id');
            $table->string("title_raw");
            $table->string("description_raw");
            $table->string("title");
            $table->string("title_searchable");
            $table->string("description");
            //postags will be displayed in sublists for user to select
            $table->enum("category", Postag::CATEGORIES)->default(Postag::CATEGORY_1);
            $table->unique(['title', 'category']);
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('postags');
    }
}
