<?php

namespace App\MKDict\FileResource;

use App\MKDict\FileResource\ByteStreamFileResource;
use App\MKDict\FileResource\FileInfo;
use App\MKDict\Security\Security;
use App\Helpers\StringHelpers;

/**
 * A file resource class representing a plain text temporary file. These files can always be safely deleted afterwards.
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class TempFileResource extends ByteStreamFileResource
{
    /**
     * Constructor
     */
    public function __construct()
    {
        $tmp_dir = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('mkdict.tmp_dir')])));
        do
        {
            $filename = Security::weak_random_string();
        }
        while(@file_exists(StringHelpers::makePath([$tmp_dir, $filename])));

        parent::__construct(new FileInfo($filename, $tmp_dir, null, array(), "w+"));
    }
}
