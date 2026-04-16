<?php

namespace App\Helpers;

use App\Models\QueryInfo;

class PosTagQueryParams
{
    public string $title = '';
    public string $column;
    public string $order;

    function __construct(array $params)
    {
        if(array_key_exists('title', $params)) $this->title = $params['title'];
        if(array_key_exists('column', $params)) $this->column = $params['column'];
        if(array_key_exists('order', $params)) $this->order = $params['order'];
    }
}
