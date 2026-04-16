<?php

namespace App\Helpers;

use App\Models\QueryInfo;
use App\Helpers\QueryParams;

class VocabularyQueryParams extends QueryParams
{
    public QueryInfo $query_info;
    public bool $use_cache;

    const COLUMN_DATE_CREATED = 'created_at';
    const COLUMN_JAPANESE = 'japanese';
    const COLUMN_TRANSLATION = 'translation_searchable';
    const COLUMN_TIMES_QUIZZED = 'times_quizzed';
    const COLUMN_LAST_QUIZZED = 'last_quizzed';
    const SORT_COLUMNS = [self::COLUMN_LAST_QUIZZED, self::COLUMN_TIMES_QUIZZED, self::COLUMN_TRANSLATION, self::COLUMN_DATE_CREATED, self::COLUMN_JAPANESE];

    function __construct(array $params, bool $use_cache = false, QueryInfo $query_info = null)
    {
        parent::__construct($params);
        $this->use_cache = $use_cache;
        if(!empty($query_info)) $this->query_info = $query_info;
    }
}
