<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Helpers\StringHelpers;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use \Illuminate\Validation\ValidationException;

class DictionaryController extends Controller
{
    const SEARCH_MODE_EXACT = "exact";
    const SEARCH_MODE_LIKE = "like";
    const SEARCH_MODE_STARTS_WITH = "starts_with";
    const SEARCH_MODE_ENDS_WITH = "ends_with";

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function vocabularySuggestions(Request $request)
    {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'query_params.page' => 'required|numeric|min:0|max:10000',
            'query_params.page_size' => 'required|numeric|min:1|max:10000',
            //'query_params.order' => 'required|in:asc,desc',
            'query_params.search_mode' => 'required|in:exact,like,starts_with,ends_with',
            'jpText' => 'required|string|min:0',
            'furiganaType' => 'required|in:hiragana,katakana'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $results['suggestions'] = $this->querySuggestions($validated);
        $results['total'] = count($results['suggestions']);

        return response()->json($results, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function generateRuby(string $kanji, string $reading): string {
        //<ruby> 漢 <rt>Kan</rt> 字 <rt>ji</rt> </ruby>
        $rubified = "";

        return $rubified;
    }

    public function getkuromojidata(Request $request, string $filename)
    {
        $kuromojiFiles = [
            'base.dat.gz',
            'cc.dat.gz',
            'check.dat.gz',
            'tid.dat.gz',
            'tid_map.dat.gz',
            'tid_pos.dat.gz',
            'unk.dat.gz',
            'unk_char.dat.gz',
            'unk_compat.dat.gz',
            'unk_invoke.dat.gz',
            'unk_map.dat.gz',
            'unk_pos.dat.gz'
        ];

        if(!in_array($filename, $kuromojiFiles)) {
            Log::error("Invalid Kuromoji file: ".$filename);
            return abort(500, 'Invalid Kuromoji file');
        }

        $kuromojiDict = StringHelpers::makePath([storage_path('app/public/data'), $filename]);
        if(config('app.env') == 'production') {
            //php's file_exists needs a leading file separator on production server
            $kuromojiDict = StringHelpers::makePathAboslute($kuromojiDict);
        }

        if(file_exists($kuromojiDict)) {
            return response()->file($kuromojiDict);
        } else {
            Log::error("Kuromoji file not found: ".$kuromojiDict);
            return abort(500, 'File does not exist');
        }
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function furiganafy(Request $request)
    {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'jpText' => 'required|string|min:0',
            'furiganaType' => 'required|in:hiragana,katakana'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        // TODO might be able to improve performance if a direct kuroshiro class is created
        Artisan::call('manakyun:kuroshiro', [
            '--action' => 'furiganafy',
            'jpText' => $validated['jpText'],
            '--furiganaType' => $validated['furiganaType'],
        ]);
        $output = Artisan::output();
        $decoded_output = json_decode($output);
        return response()->json(['tokenStream' => $decoded_output], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function index(Request $request)
    {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'query_params.page' => 'required|numeric|min:0|max:10000',
            'query_params.page_size' => 'required|numeric|min:1|max:10000',
            'query_params.order' => 'required|in:asc,desc',
            'jpText' => 'required|string|min:0',
            'entry_uid' => 'numeric|min:1'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $dictionaryResults = [];
        $dictionaryResults['dictionary__data'] = $this->queryDictionary($validated);

        return response()->json($dictionaryResults, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function querySuggestions($query_params)
    {
        $query_string = $query_params['jpText'];
        $query_string_reduced = StringHelpers::normalizeText($query_string);
        if(empty($query_string_reduced)) $query_string_reduced = $query_string;
        $search_table = StringHelpers::isOnlyKana($query_string_reduced) ? 'mk_searchterms_readings' : 'mk_searchterms_kanjis';
        $key_type = $search_table == "mk_searchterms_kanjis" ? "kanji_uid" : "reading_uid";

        $db_connection_name = config('database.mkdict_connection_prefix') . config('database.mkdict_current_version');
        $db_connections = config('database.connections');
        $db_connection = $db_connections[$db_connection_name];

        $query = DB::connection($db_connection["database"])->table($search_table);
        if ($search_table == "mk_searchterms_kanjis") {
            $query->join('mk_kanjis_vocabsuggestions', 'mk_searchterms_kanjis.kanji_uid', '=', 'mk_kanjis_vocabsuggestions.kanji_uid')
                ->join('mk_vocabsuggestions', 'mk_kanjis_vocabsuggestions.sense_uid', '=', 'mk_vocabsuggestions.sense_uid');
        } else {
            $query->join('mk_readings_vocabsuggestions', 'mk_searchterms_readings.reading_uid', '=', 'mk_readings_vocabsuggestions.reading_uid')
                ->join('mk_vocabsuggestions', 'mk_readings_vocabsuggestions.sense_uid', '=', 'mk_vocabsuggestions.sense_uid');
        }
        $query->selectRaw("$search_table.furiganas, $search_table.binary_reduced, $search_table.entry_uid, $search_table.$key_type, $search_table.priority, mk_vocabsuggestions.suggestion");

        $cases = "";
        $case_bindings = [];
        switch($query_params['query_params']['search_mode']) {
            case self::SEARCH_MODE_EXACT :
                $query->where("$search_table.binary_reduced", $query_string_reduced);
                break;
            case self::SEARCH_MODE_STARTS_WITH:
                $query->where("$search_table.binary_reduced", 'LIKE', "{$query_string_reduced}%");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            ELSE 3";
                $case_bindings = ["{$query_string_reduced}_", "{$query_string_reduced}__%"];
                break;
            case self::SEARCH_MODE_ENDS_WITH :
                $query->where("$search_table.binary_reduced", 'LIKE', "%{$query_string_reduced}");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            ELSE 3";
                $case_bindings = ["_{$query_string_reduced}", "__%{$query_string_reduced}"];
                break;
            case self::SEARCH_MODE_LIKE :
                $query->where("$search_table.binary_reduced", 'LIKE', "%{$query_string_reduced}%");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            WHEN $search_table.binary_reduced LIKE ? THEN 3
                            ELSE 4";
                $case_bindings = ["{$query_string_reduced}_%", "_%{$query_string_reduced}", "_%{$query_string_reduced}_%"];
                break;
        }

        switch($query_params['query_params']['search_mode']) {
            case self::SEARCH_MODE_ENDS_WITH :
            case self::SEARCH_MODE_STARTS_WITH :
            case self::SEARCH_MODE_LIKE :
                if(isset($query_params['entry_uid'])) {
                    $case_bindings = array_merge($case_bindings, [$query_params['entry_uid'],$query_string_reduced]);
                    $query->orderByRaw("CASE
                            WHEN $search_table.entry_uid = ? THEN 1
                            WHEN $search_table.binary_reduced = ? THEN 2
                            ELSE 3
                        END,
                        priority desc
                        CASE
                            $cases
                        END",
                        $case_bindings);
                } else {
                    array_unshift($case_bindings, $query_string_reduced);
                    $query->orderByRaw("CASE
                            WHEN $search_table.binary_reduced = ? THEN 1
                            ELSE 2
                        END,
                        priority desc,
                        CASE
                            $cases
                        END",
                    $case_bindings);
                }
                break;
            case self::SEARCH_MODE_EXACT :
                $query->orderBy('priority', 'desc');
                break;
        }

        $query->offset($query_params['query_params']['page_size'] * $query_params['query_params']['page'])
            ->limit($query_params['query_params']['page_size']);

        $matches = $query->get();
        $matches = $matches->toArray();

        $results = [];
        foreach($matches as $match) {
            $suggestion = json_decode($match->suggestion);
            $result = [
                'head' => $match->binary_reduced,
                'glosses' => $suggestion->glosses,
                'postags' => $suggestion->postags
            ];
            if (!empty($match->furiganas)) $result['furiganas'] = json_decode($match->furiganas);
            $results[] = $result;
        }

        return $results;
    }

/*     public function doQuery($query_params)
    {
        $query_string = $query_params['jpText'];
        $query_string_reduced = StringHelpers::normalizeText($query_string);
        //$inputType = StringHelpers::checkCJKTypeUniformity($query_string);
        //$search_table = (StringHelpers::hasKanji($query_string) || StringHelpers::isCJKType($inputType, StringHelpers::CHAR_TYPE_KANJI_LIKE)) ? 'mk_kanjis' : 'mk_readings';
        if(empty($query_string_reduced)) $query_string_reduced = $query_string;
        $search_table = StringHelpers::isOnlyKana($query_string_reduced) ? 'vocabsuggestions_readings' : 'vocabsuggestions_kanjis';
        $key_type = $search_table == "mk_kanjis" ? "kanji_uid" : "reading_uid";

        $query = DB::connection(config('database.db_connection_mkdict'))->table($search_table)
            ->selectRaw("DISTINCT $search_table.binary_reduced, $search_table.entry_uid, $search_table.$key_type, $search_table.priority, mk_entries_compact.entry")
            ->join('mk_entries_compact', 'mk_entries_compact.entry_uid', '=', "$search_table.entry_uid");

        $cases = "";
        $case_bindings = [];
        switch($query_params['query_params']['search_mode']) {
            case self::SEARCH_MODE_EXACT :
                $query->where("$search_table.binary_reduced", $query_string);
                break;
            case self::SEARCH_MODE_STARTS_WITH:
                $query->where("$search_table.binary_reduced", 'LIKE', "{$query_string}%");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            ELSE 3";
                $case_bindings = ["{$query_string}_", "{$query_string}__%"];
                break;
            case self::SEARCH_MODE_ENDS_WITH :
                $query->where("$search_table.binary_reduced", 'LIKE', "%{$query_string}");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            ELSE 3";
                $case_bindings = ["_{$query_string}", "__%{$query_string}"];
                break;
            case self::SEARCH_MODE_LIKE :
                $query->where("$search_table.binary_reduced", 'LIKE', "%{$query_string}%");
                $cases =   "WHEN $search_table.binary_reduced LIKE ? THEN 1
                            WHEN $search_table.binary_reduced LIKE ? THEN 2
                            WHEN $search_table.binary_reduced LIKE ? THEN 3
                            ELSE 4";
                $case_bindings = ["{$query_string}_%", "_%{$query_string}", "_%{$query_string}_%"];
                break;
        }

        switch($query_params['query_params']['search_mode']) {
            case self::SEARCH_MODE_ENDS_WITH :
            case self::SEARCH_MODE_STARTS_WITH :
            case self::SEARCH_MODE_LIKE :
                if(isset($query_params['entry_uid'])) {
                    $case_bindings = array_merge($case_bindings, [$query_params['entry_uid'],$query_string]);
                    $query->orderByRaw("CASE
                            WHEN $search_table.entry_uid = ? THEN 1
                            WHEN $search_table.binary_reduced = ? THEN 2
                            ELSE 3
                        END,
                        priority desc
                        CASE
                            $cases
                        END",
                        $case_bindings);
                } else {
                    array_unshift($case_bindings, $query_string);
                    $query->orderByRaw("CASE
                            WHEN $search_table.binary_reduced = ? THEN 1
                            ELSE 2
                        END,
                        priority desc,
                        CASE
                            $cases
                        END",
                    $case_bindings);
                }
                break;
            case self::SEARCH_MODE_EXACT :
                $query->orderBy('priority', 'desc');
                break;
        }

        $query->groupByRaw("$search_table.entry_uid")
            ->offset($query_params['query_params']['page_size'] * $query_params['query_params']['page'])
            ->limit($query_params['query_params']['page_size']);

        $matches = $query->get();
        $matches = $matches->toArray();

        $results = [];
        foreach($matches as $match) {
            $results[] = json_decode($match->entry); // TODO test if its faster to do this server side or client side
        }

        //Log::info(print_r($results,true));
        return $results;
    } */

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
