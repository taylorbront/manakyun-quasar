<?php

namespace App\MKDict\FileResource;

use App\MKDict\FileResource\ByteStreamFileResource;
use App\MKDict\FileResource\FileInfo;
use App\MKDict\Security\Security;
use App\Helpers\StringHelpers;

/**
 * A file resource class representing a log file
 *
 * @see MKDict\FileResource\FileResource
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class LogFileResource extends ByteStreamFileResource
{
    /**
     * Constructor
     *
     * @param string $logfile_type
     */
    public function __construct(string $logfile_type = "")
    {
        if(!empty($logfile_type))
        {
            $logfile_type = "{$logfile_type}_";
        }
        $log_dir = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('mkdict.log_dir')])));

        $i = 0;
        do
        {
            $filename = sprintf("{$logfile_type}log_%03d", ++$i);
        }
        while(@file_exists(StringHelpers::makePath([$log_dir, "$filename.log"])));

        parent::__construct(new FileInfo("$filename.log", $log_dir, null, array(), "w+"));
    }
}
