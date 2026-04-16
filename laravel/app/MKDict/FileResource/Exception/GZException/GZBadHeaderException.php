<?php


namespace App\MKDict\FileResource\Exception\GZException;

use App\MKDict\Exception\FatalException;
use App\MKDict\FileResource\FileInfo;

/**
 * GZBadHeaderException
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class GZBadHeaderException extends FatalException
{
    public $file_info;
    public $msg;

    /**
     * Constructor
     *
     * @param FileInfo $file_info
     */
    public function __construct(FileInfo $file_info, string $msg)
    {
        $this->file_info = $file_info;
        $this->msg = $msg;
        parent::__construct(debug_backtrace());
    }

    /**
     * @return string representation
     */
    public function get_message()
    {
        return "\n" . ltrim(strrchr(__CLASS__, '\\'),'\\') . "\n\nMessage:\n$this->msg\n\nFileInfo:\n" . print_r($this->file_info, true) . "\nTrace:\n" . print_r($this->getTrace(),true);
    }
}
