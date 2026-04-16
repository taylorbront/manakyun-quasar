<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Console\Command;
use App\Helpers\QueryResult;

class Postag extends Model
{
    use HasFactory;

    const CATEGORY_1 = 'KUROSHIRO';
    const CATEGORY_2 = 'JMDICT';
    const CATEGORY_3 = 'TEXTBOOK';
    const CATEGORIES = [self::CATEGORY_1, self::CATEGORY_2, self::CATEGORY_3];

    const SORT_COLUMN_TITLE = 'title';
    const SORT_COLUMNS = [self::SORT_COLUMN_TITLE];

    /**
     * Query vocabulary given parameters
     *
     * @param bool $get_all_fields Include all fields
     *
     * @return QueryResult
     */
    static function getPosTags($get_all_fields = false): QueryResult
    {
        $tag_query = DB::table('postags')->select('id', 'title', 'description_raw', 'category');
        if($get_all_fields) {
            $tag_query->addSelect('title_raw');
        }
        $postags_raw = $tag_query->get();
        $total_count = count($postags_raw);

        if($get_all_fields) {
            for($i = 0; $i < $total_count; $i++) {
                $postags_raw[$i]->selected = false;
            }
        }

        return new QueryResult(
            (int) $total_count,
            (int) $total_count,
            0,
            $postags_raw
        );
    }
}
