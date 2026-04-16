<?php

namespace App\MKDict\FileResource\Exception;

use App\MKDict\Exception\FatalException;
use App\MKDict\FileResource\FileInfo;

/**
 * FileResourceNotAvailableException
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class FileResourceNotAvailableException extends FatalException
{
    public $file_info;

    /**
     * Constructor
     *
     * @param FileInfo $file_info
     */
    public function __construct(FileInfo $file_info)
    {
        $this->file_info = $file_info;
        parent::__construct(debug_backtrace());
    }

    /**
     * @return get string representation
     */
    public function get_message()
    {
        return "\n" . ltrim(strrchr(__CLASS__, '\\'),'\\') . "\n\nFileInfo:\n" . print_r($this->file_info, true) . "\nTrace:\n" . print_r($this->getTrace(),true);
    }
}
