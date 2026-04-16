<?php

namespace App\Helpers;

class QueryResult
{
    public int $total;
    public int $taken;
    public int $page;
    public $data;

    function __construct($total, $taken, $page, $data)
    {
        $this->total = $total;
        $this->taken = $taken;
        $this->page = $page;
        $this->data = $data;
    }
}
