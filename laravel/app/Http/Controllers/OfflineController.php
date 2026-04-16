<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use App\Models\User;
use App\Models\ClientSyncStatus;
use App\Jobs\ExportVocabularyJob;
use Carbon\Carbon;
use \Illuminate\Validation\ValidationException;

class OfflineController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        Log::info('OfflineController::index()');
        $validator = Validator::make($request->all(), [
            'last_vocab_sync_date' => 'date',
            'client_id' => 'required|string|size:24'
        ]);
        $validator->validate();
        $validated = $validator->validated();
        $last_vocab_sync_date = array_key_exists('last_vocab_sync_date', $validated) ? new Carbon($validated['last_vocab_sync_date']) : null;
        $client_id = $validated['client_id'];

        Log::info($validated);

        $user = (object) Auth::user();
        $user->createJobsFileIfNotExists($client_id);
        $jobs_meta = json_decode(Storage::get($user->getJobsFile($client_id)));

        Log::info("ExportVocabularyJobStatus: ". $jobs_meta->ExportVocabularyJob->status);
        Log::info(print_r($jobs_meta,true));

        $dispatch_job = false;
        if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_NONE) {
            $dispatch_job = true;
        } else if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_FINISHED) {
            //re-run job only if the export data is out of date
            // Log::info('checking export job');
            if(!empty($user->last_vocab_touch)) {
                $last_vocab_update = new Carbon($user->last_vocab_touch);
                $last_vocab_export = new Carbon($jobs_meta->ExportVocabularyJob->date_to);
                $last_vocab_export_from = $jobs_meta->ExportVocabularyJob->date_from ? new Carbon($jobs_meta->ExportVocabularyJob->date_from) : null;
                // Log::info('$last_vocab_update: '.$last_vocab_update);
                // Log::info('$last_vocab_export: '.$last_vocab_export);
                // Log::info('$last_vocab_sync_date: '.$last_vocab_sync_date);
                // Log::info('$last_vocab_export_from: '.$last_vocab_export_from);
                if(!empty($last_vocab_sync_date)) {
                    // the user has synced once before
                    if($last_vocab_update->greaterThan($last_vocab_sync_date) && $last_vocab_update->greaterThan($last_vocab_export)) {
                        $dispatch_job = true;
                    }
                } else {
                    // the user has not synced yet
                    if($last_vocab_export_from) {
                        $dispatch_job = true;
                    }
                    else if($last_vocab_update->greaterThan($last_vocab_export)) {
                        $dispatch_job = true;
                    }
                }
            }
        }

        $response_data = [];

        if($dispatch_job) {
            Log::info("Dispatching job");
            if($last_vocab_sync_date) {
                $jobs_meta->ExportVocabularyJob->date_from = $last_vocab_sync_date;
            } else {
                $jobs_meta->ExportVocabularyJob->date_from = '';
            }
            $jobs_meta->ExportVocabularyJob->status = User::JOB_STATUS_PENDING;
            $jobs_meta->ExportVocabularyJob->started = '';
            $jobs_meta->ExportVocabularyJob->finished = '';
            $jobs_meta->ExportVocabularyJob->date_to = '';
            $jobs_meta->ExportVocabularyJob->use_server_time = '';
            Storage::put($user->getJobsFile($client_id), json_encode($jobs_meta));
            ExportVocabularyJob::dispatch($user->id, $client_id);
            $response_data['status'] = User::JOB_STATUS_PENDING;
        } else {
            if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_ERROR ) {
                $response_data['status'] = 'error';
            }
            else if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_RUNNING ) {
                $response_data['status'] = 'running';
            }
            else if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_FINISHED ) {
                $response_data['status'] = 'finished';
                $export_meta = json_decode(Storage::get($user->getExportStatsFile($client_id)));
                $response_data['size'] = $export_meta->size;
                if(!empty($export_meta->date_from)) $response_data['date_from'] = $export_meta->date_from;
                if(!empty($export_meta->date_to)) $response_data['date_to'] = $export_meta->date_to;
                $response_data['vocabulary']['chunks'] = $export_meta->vocabulary->chunks;
                $response_data['liebiaos']['chunks'] = $export_meta->liebiaos->chunks;
                $response_data['tags']['chunks'] = $export_meta->tags->chunks;
            }
            else if($jobs_meta->ExportVocabularyJob->status == User::JOB_STATUS_PENDING ) {
                $response_data['status'] = 'pending';
            }
        }

        return response()->json($response_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function dictionaryRecordCounts(Request $request)
    {
        //throw ValidationException::withMessages(['blalala' => "blalalal"]);

        $validator = Validator::make($request->all(), [
            'dictionary_version' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $db_connection = 'mkdict_v' . $validated['dictionary_version'];
        $db_connections = config("database.connections");
        if (empty($db_connections[$db_connection])) {
            throw ValidationException::withMessages(['database version' => "Database version '".$validated['dictionary_version']."' not found."]);
        }

        $recordData = [
            'kanjiSearchTerms' => [
                'max_count' => DB::connection($db_connection)->table('mk_searchterms_kanjis')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_searchterms_kanjis')->orderBy('kanji_uid', 'desc')->first())->kanji_uid
            ],
            'kanjisToSuggestions' => [
                'max_count' => DB::connection($db_connection)->table('mk_kanjis_vocabsuggestions')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_kanjis_vocabsuggestions')->orderBy('id', 'desc')->first())->id
            ],
            'readingSearchTerms' => [
                'max_count' => DB::connection($db_connection)->table('mk_searchterms_readings')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_searchterms_readings')->orderBy('reading_uid', 'desc')->first())->reading_uid
            ],
            'readingsToSuggestions' => [
                'max_count' => DB::connection($db_connection)->table('mk_readings_vocabsuggestions')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_readings_vocabsuggestions')->orderBy('id', 'desc')->first())->id
            ],
            'vocabularySuggestions' => [
                'max_count' => DB::connection($db_connection)->table('mk_vocabsuggestions')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_vocabsuggestions')->orderBy('sense_uid', 'desc')->first())->sense_uid
            ],
            'compactEntries' => [
                'max_count' => DB::connection($db_connection)->table('mk_entries_compact')->count(),
                'max_id' => (DB::connection($db_connection)->table('mk_entries_compact')->orderBy('entry_uid', 'desc')->first())->entry_uid
            ]
        ];

        return response()->json($recordData, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function getLatesetDictionaryVersion()
    {
        return response()->json(['version' => config('mkdict.version')], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function getDictionaryData(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|numeric',
            'table' => 'required|in:kanjiSearchTerms,kanjisToSuggestions,readingSearchTerms,readingsToSuggestions,vocabularySuggestions,compactEntries',
            'packet_size' => 'required|numeric',
            'chunk_size' => 'required|numeric',
            'max_id' => 'required|numeric',
            'dictionary_version' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $db_connection = 'mkdict_v' . $validated['dictionary_version'];
        $db_connections = config("database.connections");
        if (empty($db_connections[$db_connection])) {
            throw ValidationException::withMessages(['database version' => "Database version '".$validated['dictionary_version']."' not found."]);
        }

        $response_data = [];
        switch($validated['table']) {
            case 'kanjiSearchTerms':
                $query = DB::connection($db_connection)->table('mk_searchterms_kanjis')->select('kanji_uid', 'entry_uid', 'binary_reduced', 'furiganas', 'priority');
                $query->where('kanji_uid', '>', $validated['max_id']);
                $query->orderBy('kanji_uid', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            case 'readingSearchTerms':
                $query = DB::connection($db_connection)->table('mk_searchterms_readings')->select('reading_uid', 'entry_uid', 'binary_reduced', 'furiganas', 'priority');
                $query->where('reading_uid', '>', $validated['max_id']);
                $query->orderBy('reading_uid', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            case 'kanjisToSuggestions':
                $query = DB::connection($db_connection)->table('mk_kanjis_vocabsuggestions')->select('kanji_uid', 'sense_uid', 'id as ks_id');
                $query->where('id', '>', $validated['max_id']);
                $query->orderBy('id', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            case 'readingsToSuggestions':
                $query = DB::connection($db_connection)->table('mk_readings_vocabsuggestions')->select('reading_uid', 'sense_uid', 'id as rs_id');
                $query->where('id', '>', $validated['max_id']);
                $query->orderBy('id', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            case 'vocabularySuggestions':
                $query = DB::connection($db_connection)->table('mk_vocabsuggestions')->select('sense_uid', 'suggestion');
                $query->where('sense_uid', '>', $validated['max_id']);
                $query->orderBy('sense_uid', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            case 'compactEntries':
                $query = DB::connection($db_connection)->table('mk_entries_compact')->select('entry_uid', 'entry');
                $query->where('entry_uid', '>', $validated['max_id']);
                $query->orderBy('entry_uid', 'asc')->limit($validated['packet_size']);
                $response_data['records'] = array_chunk($query->get()->toArray(), $validated['chunk_size']);
                break;
            default:
                throw ValidationException::withMessages(['table' => 'Table not found.']);
        }

        return response()->json($response_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }


    /**
     * Get sync state
     *
     * @return \Illuminate\Http\Response
     */
    public function getSyncState()
    {

    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function edit($id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        //
    }
}
