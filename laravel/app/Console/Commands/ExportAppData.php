<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;
use App\Helpers\StringHelpers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Models\Postag;

class ExportAppData extends Command
{
    const EXPORT_FILE_POSTAGS = 'postags.json';

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:exportAppData';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Export dictionary and app related data';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    public function getPostTagsFile($relative = true)
    {
        if($relative) {
            return StringHelpers::makePath([config('app.public_export_path'), self::EXPORT_FILE_POSTAGS]);
        } else {
            return StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('app.public_export_path'), self::EXPORT_FILE_POSTAGS])));
        }

    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $this->warn('This function will overwrite previously exported public data and may corrupt existing user data on the client side. Only use this command once.');
        if ($this->confirm('Are you sure you want to export public data?')) {
            $this->info("Creating public data exports...");
            $export_path = $this->getPostTagsFile();
            $this->exportPosTags($export_path);
        }
        return 0;
    }

    public function exportPosTags($path)
    {
        $postags = Postag::getPosTags(true);
        $postags_string = trim(json_encode($postags->data), " \t\n\r\0\x0B[]");

        Storage::put($path, '['.$postags_string.']');
        $from = $this->getPostTagsFile(false);
        $to_pre = str_replace('laravel', '', base_path());
        $to = StringHelpers::makePath([$to_pre, config('mkdict.posttag_dir'), self::EXPORT_FILE_POSTAGS]);
        copy($from, $to);
    }
}
