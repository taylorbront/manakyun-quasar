<?php

namespace App\Helpers;

use App\Models\QueryInfo;
use App\Helpers\QueryResult;

class VocabularyQueryResult extends QueryResult
{
    public string $query_id = '0';

    function __construct($total, $taken, $page, $vocabulary_data, $query_id = null)
    {
        if($query_id) $this->query_id = $query_id;
        parent::__construct($total, $taken, $page, $vocabulary_data);
    }
}
