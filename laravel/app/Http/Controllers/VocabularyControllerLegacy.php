<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use App\Helpers\StringHelpers;
use Carbon\Carbon;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use App\Models\User;
use App\Models\Tag;
use App\Models\Liebiao;
use App\Models\QueryInfo;
use App\Models\QueryState;
use App\Models\Vocabulary;
use App\Models\AudioFile;
use App\Helpers\VocabularyQueryParams;
use App\Helpers\VocabularyQueryResult;
use Illuminate\Http\File;
use App\Console\Commands\ExportAppData;


class VocabularyControllerLegacy extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $user = Auth::user();

        $page_request_data = $request->input('form_data');
        $form_data = json_decode($page_request_data, true);

        $return_data = [];

        //Log::info(print_r($form_data,true));

        if(array_key_exists('new_vocab_data', $form_data)) {
            $return_data['stored'] = $this->store($request, $form_data, false);
        }

        if(array_key_exists('query_params', $form_data)) {
            $return_data['query_result'] = $this->query($form_data);
            $vocab_data = $return_data['query_result']['vocabulary_data'];
            $return_data['vocabulary_data'] = $vocab_data;
            unset($return_data['query_result']['vocabulary_data']);
        }

        if (array_key_exists('delete_request', $form_data)) {
            $this->delete($form_data);
        }

        /*
            query_result?: ItemizedPageResult
            vocabulary_data?: Array<Vocabulary>
            stored?: Array<VocabularyIndexed>
        */

        //Log::info(print_r($return_data,true));

        return response()->json($return_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }


    /**
     * Query form data
     *
     * @param  mixed | array    $form_data  Decoded form data
     * @return \Illuminate\Http\Response | array
     */
    public function query($form_data, bool $return_response = true)
    {
        $user = (object) Auth::user();

        $validator = Validator::make($form_data, [
            'query_params.sort_params.page' => 'required|numeric|min:0|max:10000',
            'query_params.sort_params.page_size' => 'required|numeric|min:1|max:10000',
            'query_params.sort_params.column' => 'required|string|in:'.implode(',', VocabularyQueryParams::SORT_COLUMNS),
            'query_params.sort_params.order' => 'required|in:asc,desc',
            'query_params.query_id' => 'required|alpha_num',
            'query_params.use_cache' => 'required|bool'
            //query cache can be used when the pagination and sorting doesnt change
            //if search params change, do not use query cache
            //client is responsible for determining if query cache can be used (better for performance)
        ]);

        $validator->validate();
        $validated = $validator->validated();

        $query_id = $validated['query_params']['query_id'];
        $use_cache = $validated['query_params']['use_cache'];

        $query_info = QueryInfo::where('user_id', $user->id)->where('query_id', $query_id)->first();

        // the query id can represent one of the following:
        //1) The query_id is 0 or not found, this is a new query
        //2) The query_id is stale, the client needs a new query_id
        //3) The query_id is fine
        if(empty($query_info) || QueryInfo::isEmptyQueryID($query_id)) {
            $use_cache = false;
            $query_id = QueryInfo::generateNewQueryID();
            $query_info = QueryInfo::create([
                'query_id' => $query_id,
                'user_id' => $user->id,
                'expires' => Carbon::now()->addDays(QueryInfo::QUERY_EXPIRATION_DAYS),
            ]);
        } else if(!empty($query_info) && !empty($user->last_vocab_touch)) {
            if((new Carbon($user->last_vocab_touch))->greaterThan(new Carbon($query_info->updated_at))) {
                $query_info->delete();
                $query_id = QueryInfo::generateNewQueryID();
                $query_info = QueryInfo::create([
                    'query_id' => $query_id,
                    'user_id' => $user->id,
                    'expires' => Carbon::now()->addDays(QueryInfo::QUERY_EXPIRATION_DAYS),
                ]);
                $use_cache = false;
            }
        } else {
            $query_info->expires = Carbon::now()->addDays(QueryInfo::QUERY_EXPIRATION_DAYS);
            $query_info->updated_at = Carbon::now();
            $query_info->save();
        }



        $query_params = new VocabularyQueryParams([
            'page' => $validated['query_params']['sort_params']['page'],
            'page_size' => $validated['query_params']['sort_params']['page_size'],
            'column' => $validated['query_params']['sort_params']['column'],
            'order' => $validated['query_params']['sort_params']['order']
        ], $use_cache, $query_info);

        $query_results = Vocabulary::getVocabulary($query_params, $user, true, $query_info);
        if(!$use_cache) {
            //if we didnt use cache, then need to update the total count
            $query_info->results_count = $query_results->total;
            $query_info->save();
        }

        return [
            'total' => $query_results->total,
            'taken' => $query_results->taken,
            'page' => $query_results->page,
            'query_id' => $query_info->query_id,
            'vocabulary_data' => $query_results->data
        ];
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  mixed | array    $form_data  Decoded form data
     * @return \Illuminate\Http\Response | array
     */
    public function store(Request $request, $form_data, bool $return_response = true)
    {
        $user = (object) Auth::user();

        //Log::info(print_r($input,true));

        $validator = Validator::make($form_data, [
            'new_vocab_data' => 'array|max:1000',
            'new_vocab_data.*.id' => 'numeric|min:1',
            'new_vocab_data.*.audio_index' => 'numeric|min:0|max:100',
            'new_vocab_data.*.head' => 'required|string|min:1|max:500',
            'new_vocab_data.*.status' => 'required|string',
            'new_vocab_data.*.created_at' => 'string|date',
            'new_vocab_data.*.no_quiz' => 'required|boolean',
            'new_vocab_data.*.note' => 'string|max:1000',
            'new_vocab_data.*.hint' => 'string|max:1000',
            'new_vocab_data.*.variants' => 'array',
            'new_vocab_data.*.variants.*' => 'string|min:1|max:500',
            'new_vocab_data.*.translations' => 'array',
            'new_vocab_data.*.translations.*' => 'string|min:1|max:500',
            'new_vocab_data.*.examples.*' => 'array',
            'new_vocab_data.*.examples.example' => 'string|min:1|max:1000',
            'new_vocab_data.*.examples.translation' => 'string|min:1|max:1000',
            'new_vocab_data.*.tags' => 'array',
            'new_vocab_data.*.tags.*' => 'numeric|min:1|exists:tags,id',
            'new_vocab_data.*.liebiaos' => 'array',
            'new_vocab_data.*.liebiaos.*' => 'numeric|min:1|exists:liebiaos,id',
            'new_vocab_data.*.postags' => 'array',
            'new_vocab_data.*.postags.*' => 'numeric|min:1|exists:postags,id',
        ]);

        $validator->validate();
        $validated = $validator->validated();

        $new_vocabs = [];
        $last_vocab_touch = 0;
        foreach($validated['new_vocab_data'] as &$new_vocab) {
            if(isset($new_vocab['audio_index'])) {
                Log::info('audio_index: ' . $new_vocab['audio_index']);
                $audio_file_key = 'audio_file_'.$new_vocab['audio_index'];
                Log::info($audio_file_key);
                if($request->file($audio_file_key)) {
                    Log::info('audio file found!');
                    $file_validator = Validator::make($request->all(), [
                        "$audio_file_key" => 'file|max:5000', //file size in bytes
                    ]);
                    $file_validator->validate();
                    $new_vocab['audio_file'] = $request->file($audio_file_key);
                }
            }
            $created_vocab = $this->createVocab($new_vocab);
            $last_vocab_touch = $created_vocab['last_vocab_touch'];
            $created_vocab['is_tent'] = false;
            $new_vocabs[] = $created_vocab;
        }

        $user->last_vocab_touch = $last_vocab_touch;
        $user->save();

        if ($return_response) {
            $return_data = [
                'total' => 0,
                'taken' => 0,
                'page' => 0,
                'query_id' => 0,
                'vocabulary_data' => [],
            ];
            if($new_vocabs) {
                $return_data['stored'] = $new_vocabs;
            }
            return response()->json($return_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        } else {
            return $new_vocabs;
        }
    }

    /**
     * Creates a single vocabulary
     *
     * @param array $vocab_data Vocabulary data for new vocab
     *
     * @return \Illuminate\Http\Response
     */
    protected function createVocab($vocab_data)
    {
        $user = (object) Auth::user();

        $new_vocab_data = [
            'user_id' => $user->id,
            'status' => $vocab_data['status'],
            'word' => true,
            'no_quiz' => $vocab_data['no_quiz'],
        ];
        if(array_key_exists('created_at', $vocab_data)) {
            $new_vocab_data['created_at'] = $vocab_data['created_at'];
            $new_vocab_data['updated_at'] = $vocab_data['created_at'];
            $new_vocab_data['last_vocab_touch'] = (new Carbon($vocab_data['created_at']))->timestamp;
        } else {
            $now = Carbon::now();
            $new_vocab_data['created_at'] = $now;
            $new_vocab_data['updated_at'] = $now;
            $new_vocab_data['last_vocab_touch'] = $now->timestamp;
        }

        $new_vocab = Vocabulary::create($new_vocab_data);

        $stored_vocab_data = [
            'vocab_id' => $new_vocab->id,
            'created_at' => $new_vocab->created_at,
            'status' => $vocab_data['status'],
            'no_quiz' => $vocab_data['no_quiz'],
        ];

        /*
        export type VocabularyIndexed = {
            vocab_id: number
            is_tent: boolean
            head: CJKSentenceIndexed
            created_at: string
            variants?: Array<CJKSentenceIndexed>
            status: VocabularyStatus
            last_quiz?: string
            audio_file?: {vocab_id: number, file_name: string}
            translations?: Array<SentenceIndexed>
            examples?: Array<ExampleIndexed>
            tags?: Array<number>
            postags?: Array<number>
            note?: SentenceIndexed
            liebiaos?: Array<number>
            hint?: SentenceIndexed
            no_quiz?: boolean
            selected?: boolean
        }
        */


        $head_data = [
            'vocabulary_id' => $new_vocab->id,
            'text_raw' => StringHelpers::normalizeText($vocab_data['head']),
            'text_searchable_kanji_only' => StringHelpers::makeSearchableTextKanjiOnly($vocab_data['head']),
            'text_searchable_kana_only' => StringHelpers::makeSearchableTextKanaOnly($vocab_data['head'])
        ];
        $head_id = DB::table('heads')->insertGetId($head_data);
        $stored_vocab_data['head'] = [
            'sent_id' => $head_id,
            'text_raw' => $head_data['text_raw'],
            'text_searchable_kanji_only' => $head_data['text_searchable_kanji_only'],
            'text_searchable_kana_only' => $head_data['text_searchable_kana_only']
        ];

        if(!empty($vocab_data['variants'])) {
            $stored_vocab_data['variants'] = [];
            foreach($vocab_data['variants'] as $variant) {
                $variant_data = [
                    'vocabulary_id' => $new_vocab->id,
                    'text_raw' => StringHelpers::normalizeText($variant),
                    'text_searchable_kanji_only' => StringHelpers::makeSearchableTextKanjiOnly($variant),
                    'text_searchable_kana_only' => StringHelpers::makeSearchableTextKanaOnly($variant),
                    'variant' => true
                ];
                $variant_id = DB::table('heads')->insertGetId($variant_data);
                $stored_vocab_data['variants'][] = [
                    'sent_id' => $variant_id,
                    'text_raw' => $head_data['text_raw'],
                    'text_searchable_kanji_only' => $head_data['text_searchable_kanji_only'],
                    'text_searchable_kana_only' => $head_data['text_searchable_kana_only']
                ];
            }
        }

        if(!empty($vocab_data['note'])) {
            $note_data = [
                'vocabulary_id' => $new_vocab->id,
                'text_raw' => StringHelpers::normalizeText($vocab_data['note']),
                'text_searchable' => StringHelpers::makeSearchableText($vocab_data['note']),
            ];
            $note_id = DB::table('notes')->insertGetId($note_data);
            $stored_vocab_data['note'] = [
                'sent_id' => $note_id,
                'text_raw' => $note_data['text_raw'],
                'text_searchable' => $note_data['text_searchable']
            ];
        }

        if(!empty($vocab_data['hint'])) {
            $hint_data = [
                'vocabulary_id' => $new_vocab->id,
                'text_raw' => StringHelpers::normalizeText($vocab_data['hint']),
                'text_searchable' => StringHelpers::makeSearchableText($vocab_data['hint']),
            ];
            $hint_id = DB::table('hints')->insertGetId($hint_data);
            $stored_vocab_data['hint'] = [
                'sent_id' => $hint_id,
                'text_raw' => $hint_data['text_raw'],
                'text_searchable' => $hint_data['text_searchable']
            ];
        }

        if(!empty($vocab_data['translations'])) {
            $stored_vocab_data['translations'] = [];
            foreach($vocab_data['translations'] as $translation) {
                $translation_data = [
                    'vocabulary_id' => $new_vocab->id,
                    'text_raw' => StringHelpers::normalizeText($translation),
                    'text_searchable' => StringHelpers::makeSearchableText($translation),
                ];
                $translation_id = DB::table('translations')->insertGetId($translation_data);
                $stored_vocab_data['translations'][] = [
                    'sent_id' => $translation_id,
                    'text_raw' => $translation_data['text_raw'],
                    'text_searchable' => $translation_data['text_searchable'],
                ];
            }
        }

        if(!empty($vocab_data['examples'])) {
            $stored_vocab_data['examples'] = [];
            foreach($vocab_data['examples'] as $example) {
                $example_data = [
                    'vocabulary_id' => $new_vocab->id,
                    'text_raw' => StringHelpers::normalizeText($example['example']),
                    'text_searchable_kanji_only' => StringHelpers::makeSearchableTextKanjiOnly($example['example']),
                    'text_searchable_kana_only' => StringHelpers::makeSearchableTextKanaOnly($example['example']),
                    'translation_raw' => StringHelpers::normalizeText($example['translation']),
                    'translation_searchable' => StringHelpers::makeSearchableText($example['translation'])
                ];
                $example_id = DB::table('examples')->insertGetId($example_data);
                $stored_vocab_data['examples'][] = [
                    'sent_id' => $example_id,
                    'text_raw' => $example_data['text_raw'],
                    'text_searchable_kanji_only' => $example_data['text_searchable_kanji_only'],
                    'text_searchable_kana_only' => $example_data['text_searchable_kana_only'],
                    'translation_raw' => $example_data['translation_raw'],
                    'translation_searchable' => $example_data['translation_searchable'],
                ];
            }
        }


        if(!empty($vocab_data['tags'])) {
            $stored_vocab_data['tags'] = $vocab_data['tags'];
            foreach($vocab_data['tags'] as $tag_id) {
                DB::table('tag_vocabulary')->insert([
                    'vocabulary_id' => $new_vocab->id,
                    'tag_id' => $tag_id
                ]);
            }
        }

        if(!empty($vocab_data['liebiaos'])) {
            $stored_vocab_data['liebiaos'] = $vocab_data['liebiaos'];
            foreach($vocab_data['liebiaos'] as $liebiao) {
                DB::table('liebiao_vocabulary')->insert([
                    'vocabulary_id' => $new_vocab->id,
                    'liebiao_id' => $liebiao
                ]);
            }
        }

        if(!empty($vocab_data['postags'])) {
            $stored_vocab_data['postags'] = $vocab_data['postags'];
            foreach($vocab_data['postags'] as $postag) {
                DB::table('postag_vocabulary')->insert([
                    'vocabulary_id' => $new_vocab->id,
                    'postag_id' => $postag
                ]);
            }
        }

        if(!empty($vocab_data['audio_file'])) {
            $audio_file_original_name = StringHelpers::normalizeText(trim($vocab_data['audio_file']->getClientOriginalName()));
            // $audio_file = new File(storage_path('app/seeders/audio/').$audio_file_original_name);
            // $audio_file_hashed_name = $audio_file->hashName();
            // Storage::putFileAs($user->getAudioFileDirectory(), $audio_file, $audio_file_hashed_name);
            $path = $vocab_data['audio_file']->store($user->getAudioFileDirectory());
            AudioFile::create([
                'user_id' => $user->id,
                'vocabulary_id' => $new_vocab->id,
                'file_name' => $vocab_data['audio_file']->hashName(),
                'original_name' => $audio_file_original_name,
                'extension' => $vocab_data['audio_file']->clientExtension()
            ]);
        }

        return $stored_vocab_data;
    }

    /**
     * Tells browser to download audio
     *
     * @return \Illuminate\Http\Response
     */
    public function getAudio(Request $request, $id)
    {
        $user = (object) Auth::user();
        $audio_dir = $user->getAudioFileDirectory();
        $file_name = DB::table('audio_files')->where('id', $id)->pluck('file_name');
        if(empty($file_name)) {
            Log::error("Audio file not found: $id");
            return abort(500, 'Audio file not found');
        }
        $file_name = $file_name[0];
        $audio_path_relative = StringHelpers::makePath([$audio_dir, $file_name]);
        $audio_path_abs = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', $audio_path_relative])));

        if(Storage::exists($audio_path_relative)) {
            return response()->download($audio_path_abs);
        } else {
            Log::error("Audio file not found:");
            Log::error($audio_path_abs);
            return abort(500, 'Audio does not exist');
        }
    }

    /**
     * Tells browser to download audio
     *
     * @return \Illuminate\Http\Response
     */
    public function getAudios(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'array|min:1|max:100',
            'ids.*' => 'numeric|min:1'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $user = (object) Auth::user();

        $audio_dir = $user->getAudioFileDirectory();
        $audio_files = DB::table('audio_files')->whereIn('id', $validated['ids'])->get();
        if(empty($audio_files) || count($audio_files) !== count($validated['ids'])) {
            Log::error("Audio files not found");
            return abort(500, 'Audio files not found');
        }

        $audio_data = [];
        foreach($audio_files as $audio_file) {
            $audio_path_relative = StringHelpers::makePath([$audio_dir, $audio_file->file_name]);
            $audio_path_abs = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', $audio_path_relative])));
            try {
                $audio_data[] = [
                    'audio' => base64_encode(file_get_contents($audio_path_abs)),
                    'id' => $audio_file->id,
                    'filename' => $audio_file->original_name,
                    'vocab_id' => $audio_file->vocabulary_id
                ];
            } catch (\Exception $e) {
                Log::error("Audio file could not be read");
                return abort(500, 'Audio files not found');
            }
        }

        return response()->json($audio_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function downloadExportFile(Request $request)
    {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|string|size:24',
            'vocabulary_chunk' => 'numeric|min:0|max:10000|prohibits:liebiao_chunk,tag_chunk,postags',
            'liebiao_chunk' => 'numeric|min:0|max:10000|prohibits:vocabulary_chunk,tag_chunk,postags',
            'tag_chunk' => 'numeric|min:0|max:10000|prohibits:liebiao_chunk,vocabulary_chunk,postags',
            'postags' => 'boolean|prohibits:liebiao_chunk,vocabulary_chunk,tag_chunk'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $file_type = "";
        $chunk_index = 0;
        if(isset($validated['postags'])) {
            $exportCommand = new ExportAppData();
            $file_rel = $exportCommand->getPostTagsFile();
            $file_abs = $exportCommand->getPostTagsFile(false);
        } else {
            if(isset($validated['vocabulary_chunk'])) {
                $file_type = User::EXPORT_FILE_VOCABULARY;
                $chunk_index = $validated['vocabulary_chunk'];
            }
            if(isset($validated['liebiao_chunk'])) {
                $file_type = User::EXPORT_FILE_LIEBIAOS;
                $chunk_index = $validated['liebiao_chunk'];
            }
            if(isset($validated['tag_chunk'])) {
                $file_type = User::EXPORT_FILE_TAGS;
                $chunk_index = $validated['tag_chunk'];
            }
            $file_rel = $user->getExportFile($file_type, $validated['client_id'], true, $chunk_index);
            $file_abs = $user->getExportFile($file_type, $validated['client_id'], false, $chunk_index);
        }

        if(Storage::exists($file_rel)) {
            return response()->file($file_abs);
        } else {
            Log::error("File file not found:");
            Log::error($file_abs);
            return abort(500, 'File does not exist');
        }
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
        //TODO make sure to update user->last_vocab_update
    }

    /**
     * Delete vocab
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function delete($form_data)
    {
        $user = (object) Auth::user();

        $validator = Validator::make($form_data, [
            'delete_request' => 'required|array',
            'delete_request.*' => 'required|numeric',
        ]);

        $validator->validate();
        $validated = $validator->validated();
        $last_vocab_touch = 0;

        foreach($validated['delete_request'] as $vocab_id) {
            $last_vocab_touch = Carbon::now();
            // where('user_id', $user->id) is a critical security requirement!!
            DB::table('vocabularies')->where('id', $vocab_id)->where('user_id', $user->id)->delete();
            // DB::table('deleted_vocabularies')
        }

        $user->last_vocab_touch = $last_vocab_touch;
        $user->save();
    }
}
