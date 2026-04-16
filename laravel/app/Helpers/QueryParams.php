<?php

namespace App\Helpers;

class QueryParams
{
    public int $page;
    public int $page_size;
    public string $column; // VocabularyQueryParams::COLUMN_DATE_CREATED, etc.
    public string $order;
    public string $date_from;
    public string $date_to;
    public bool $use_server_time = false; // query the touched time

    const DATA_TYPE_INDEXED = 1;
    const DATA_TYPE_REGULAR = 2;
    const DATA_TYPE_PREVIEW = 3;

    function __construct(array $params)
    {
        if(array_key_exists('page', $params)) $this->page = $params['page'];
        if(array_key_exists('page_size', $params)) $this->page_size = $params['page_size'];
        if(array_key_exists('order', $params)) $this->order = $params['order'];
        if(array_key_exists('column', $params)) $this->column = $params['column'];
        if(array_key_exists('date_from', $params)) $this->date_from = $params['date_from'];
        if(array_key_exists('date_to', $params)) $this->date_to = $params['date_to'];
        if(array_key_exists('use_server_time', $params)) $this->use_server_time = $params['use_server_time'];
    }
}
