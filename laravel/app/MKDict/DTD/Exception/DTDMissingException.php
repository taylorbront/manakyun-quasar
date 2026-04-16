<?php

namespace App\MKDict\DTD\Exception;

/**
 * DTDMissingException
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class DTDMissingException
{
    public $msg;

    /**
     * Get string message
     *
     * @return string
     */
    public function get_message()
    {
        return "\n" . ltrim(strrchr(__CLASS__, '\\'),'\\');
    }
}
