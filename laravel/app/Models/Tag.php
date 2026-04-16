<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use App\Models\User;
use App\Models\Vocabulary;
use Carbon\Carbon;
use Illuminate\Console\Command;
use App\Helpers\TagQueryParams;
use App\Helpers\QueryResult;
use App\Helpers\QueryParams;

class Tag extends Model
{
    use HasFactory;

    const MAX_TAGS = 1000;

    const SORT_COLUMN_CREATED_AT = 'created_at';
    const SORT_COLUMN_TITLE = 'title';
    const SORT_COLUMN_TOTAL = 'vocabulary_count';
    const SORT_COLUMNS = [self::SORT_COLUMN_TOTAL, self::SORT_COLUMN_TITLE, self::SORT_COLUMN_CREATED_AT ];

    /**
     * Query vocabulary given parameters
     *
     * @param TagQueryParams $query_params
     * @param User $user
     * @param bool $auto_page If true and the page number is too high, this function will automatically change the page number so that vocabs are returned
     * @param QueryInfo $query_info
     *
     * @return VocabularyQueryResult
     */
    static function getTags(TagQueryParams $query_params, User $user, bool $auto_page = true, int $query_type = QueryParams::DATA_TYPE_REGULAR): QueryResult
    {
        $tag_query = DB::table('tags')->where('user_id', $user->id);
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $tag_query->selectRaw('id AS tag_id, title, description, vocabulary_count, created_at, touched, title_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $tag_query->selectRaw('id AS tag_id, title, description, vocabulary_count, created_at, touched');
                break;
        }

        $time_field = $query_params->use_server_time ? 'tags.touched' : 'tags.created_at';
        if(!empty($query_params->date_from)) {
            $tag_query->where($time_field, '>=', (new Carbon($query_params->date_from))->timestamp);
        }
        if(!empty($query_params->date_to)) {
            $tag_query->where($time_field, '<=', (new Carbon($query_params->date_to))->timestamp);
        }

        $total_count = $tag_query->count();

        $page = $query_params->page;
        $start = $query_params->page * $query_params->page_size;
        $taken = $query_params->page_size;

        if($auto_page) {
            if($start >= $total_count) {
                $page = intdiv($total_count,$query_params->page_size);
                $start = $page * $query_params->page_size;
            }
        }

        $tags_raw = $tag_query->skip($start)->take($taken)->get();
        $taken = count($tags_raw);

        return new QueryResult(
            (int) $total_count,
            (int) $taken,
            (int) $page,
            $tags_raw
        );
    }
}
