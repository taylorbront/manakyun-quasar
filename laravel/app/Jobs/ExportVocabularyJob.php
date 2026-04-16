<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
use Carbon\Carbon;
use Throwable;

class ExportVocabularyJob implements ShouldQueue, ShouldBeUnique
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * The user id
     *
     * @var int
     */
    private $user_id = 0;

    /**
     * The clint id
     *
     * @var string
     */
    private $client_id = '';

    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct($user_id, $client_id)
    {
        $this->user_id = $user_id;
        $this->client_id = $client_id;
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        Log::info('ExportVocabularyJob:handle()');

        $user = User::where('id', $this->user_id)->first();

        if(empty($user)) {
            Log::info("No user found with id: {$this->user_id}");
            return 0;
        }

        $jobs_file = $user->getJobsFile($this->client_id);

        $jobs_meta = json_decode(Storage::get($jobs_file));
        $export_params = [
            'user' => $this->user_id,
            '--client_id' => $this->client_id
        ];
        if(!empty($jobs_meta->ExportVocabularyJob->date_from)) {
            $export_params['--date_from'] = $jobs_meta->ExportVocabularyJob->date_from;
        }
        $export_params['--date_to'] = (Carbon::now())->toISOString();

        if(!empty($jobs_meta->ExportVocabularyJob->use_server_time)) {
            $export_params['--use_server_time'] = $jobs_meta->ExportVocabularyJob->use_server_time;
        }

        $jobs_meta->ExportVocabularyJob->status = User::JOB_STATUS_RUNNING;
        $jobs_meta->ExportVocabularyJob->started = (Carbon::now())->toISOString();
        $jobs_meta->ExportVocabularyJob->date_to = $export_params['--date_to'];
        $jobs_meta->ExportVocabularyJob->finished = '';
        Storage::put($jobs_file, json_encode($jobs_meta));
        Log::info($export_params);

        Artisan::call('manakyun:exportVocabulary', $export_params);

        Log::info('ExportVocabularyJob finished!');

        $jobs_meta = json_decode(Storage::get($jobs_file));
        $jobs_meta->ExportVocabularyJob->status = User::JOB_STATUS_FINISHED;
        $jobs_meta->ExportVocabularyJob->finished = (Carbon::now())->toISOString();
        Storage::put($jobs_file, json_encode($jobs_meta));
    }

    /**
     * The unique ID of the job.
     *
     * @return string
     */
    public function uniqueId()
    {
        return $this->user_id . $this->client_id;
    }

    /**
     * Handle a job failure.
     */
    public function failed(Throwable $exception): void
    {
        $user = User::where('id', $this->user_id)->first();
        $jobs_file = $user->getJobsFile($this->client_id);

        $jobs_meta = json_decode(Storage::get($jobs_file));
        $jobs_meta->ExportVocabularyJob->status = User::JOB_STATUS_ERROR;
        $jobs_meta->ExportVocabularyJob->finished = (Carbon::now())->toISOString();
        Storage::put($jobs_file, json_encode($jobs_meta));
    }
}
