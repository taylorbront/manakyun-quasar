<?php

namespace App\Helpers;

use App\Models\QueryInfo;
use App\Helpers\QueryParams;

class LiebiaoQueryParams extends QueryParams
{
    public $title = '';

    function __construct(array $params)
    {
        parent::__construct($params);
        if(array_key_exists('title', $params)) $this->title = $params['title'];
    }
}
