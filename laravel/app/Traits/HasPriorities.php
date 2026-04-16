<?php

namespace App\Traits;
use Illuminate\Support\Facades\Log;

trait HasPriorities {

    /**
     * Calculate priority index
     *
     * @param mixed $priorities
     * @return int
     */
    function GetPriorityNumber($priorities)
    {
        $score = 0;
        foreach($priorities as $priority) {
            $pri_binraw = isset($priority->binary_raw) ? $priority->binary_raw : $priority['binary_raw'];
            if(substr($pri_binraw, 0, 4) == 'news') {
                if(intval(substr($pri_binraw, -1, 1)) == 1) {
                    $score += 2;
                } else if(substr($pri_binraw, -1, 1) == 2) {
                    $score += 1;
                }
            } else if (substr($pri_binraw, 0, 4) == 'ichi') {
                if(intval(substr($pri_binraw, -1, 1)) == 1) {
                    $score += 1;
                }
            } else if (substr($pri_binraw, 0, 4) == 'spec') {
                $score += 1;
            } else if (substr($pri_binraw, 0, 3) == 'gai') {
                $score += 1;
            } else if (substr($pri_binraw, 0, 2) == 'nf') {
                if(intval(substr($pri_binraw, -2, 2)) < 10) {
                    $score += 2;
                } else {
                    $score += 1;
                }
            }
        }
        return $score;
    }

}
