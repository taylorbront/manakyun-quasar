<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class QueryInfo extends Model
{
    use HasFactory;

    const EMPTY_QUERY_ID = "0";
    const QUERYID_LENGTH = 20;
    const QUERY_EXPIRATION_DAYS = 4;

    //protected $table = 'queryinfo';

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'query_id',
        'expires',
        'user_id',
        'results_count',
        'created_at',
        'updated_at',
        'has_selection'
    ];

    protected $table = 'queryinfos';

    static function generateNewQueryID() {
        return Str::random(self::QUERYID_LENGTH);
    }

    static function isEmptyQueryID(string $query_id): bool {
        return strcmp($query_id, QueryInfo::EMPTY_QUERY_ID) == 0;
    }
}
