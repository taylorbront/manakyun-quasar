<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class JDictionary
{
    /**
     * Data type of query
     */
    const KANJI_TYPE = 1;
    const READING_TYPE = 2;
    const SENSE_TYPE = 3;

    /**
     * Search parameters
     */
    const NARROWED_SEARCH_THRESHOLD = 0;
    const RESULTS_COUNT_RETURNED_DEFAULT = 20;

    public $search_results_page_size = 10;

    /**
     * Get type hint kanji, kana, or english
     *
     * @param string $input_word
     * @return int
     */
    public function GetTypeHint($input_word)
    {
        $cjk_range = [0x4E00, 0x9FFF];
        $hiragana_range = [0x3040, 0x309F];
        $katakana_range = [0x30A0, 0x30FF];
        $cjk_symbols = [0x3000, 0x303F];

        $has_kana = false;

        for($i=0; $i<mb_strlen($input_word); $i++) {
            $ord = mb_ord(mb_substr($input_word, $i, 1));
            if($ord > $cjk_range[0] && $ord < $cjk_range[1] ) {
                return self::KANJI_TYPE;
            } else if ($ord > $hiragana_range[0] && $ord < $hiragana_range[1]) {
                $has_kana = true;
            } else if ($ord > $katakana_range[0] && $ord < $katakana_range[1]) {
                $has_kana = true;
            } else if ($ord > $cjk_symbols[0] && $ord < $cjk_symbols[1]) {
                return self::KANJI_TYPE;
            }
        }

        return $has_kana ? self::READING_TYPE : self::SENSE_TYPE;
    }

    /**
     * Clean the search query string
     *
     * @param string $query_string
     * @return string
     */
    public function CleanQueryString($query_string)
    {
        //@TODO any jdict entries with punctuation?
        //@TODO this may want to replace white space first then normalize and case fold
        $qs_n = \Normalizer::normalize($query_string, \Normalizer::FORM_KC);
        $qs_n_f = mb_convert_case($qs_n, MB_CASE_FOLD);
        $qs_n_f_w = preg_replace('/[\pZ]+/u','', $qs_n_f);
        //this will place quotes around the string so need to remove them
        $qs_n_f_w_safe = DB::connection()->getPdo()->quote($qs_n_f_w);
        $qs_n_f_w_safe = substr($qs_n_f_w_safe, 1, -1);
        return $qs_n_f_w_safe;
    }

    /**
     * Search dictionary by keyword and entry uid
     *
     * @param string $keyword
     * @param int $entry_uid
     * @param int $start
     * @param int $offset
     */
    public function SearchByKeywordAndId($keyword, $entry_uid, $page = 1)
    {
        //Log::info('SearchByKeywordAndId');
        $query_string = $this->CleanQueryString($keyword);
        $type = $this->GetTypeHint($query_string);
        $search_table = '';
        $key_type = '';
        $use_priority = 0;
        switch($type) {
            case self::KANJI_TYPE:
                $search_table = 'mk_search_terms_kanjis';
                $key_type = 'kanji_uid';
                $use_priority = 1;
                break;
            case self::READING_TYPE:
                $search_table = 'mk_search_terms_readings';
                $key_type = 'reading_uid';
                $use_priority = 1;
                break;
            case self::SENSE_TYPE:
                $search_table = 'mk_search_terms_glosses';
                $key_type = 'gloss_uid';
                $use_priority = 0;
                break;
        }

        $matches = $this->FuzzySearchByKeywordAndID($search_table, $key_type, $entry_uid, $query_string, $use_priority, $page);

        if($matches->count() <= self::NARROWED_SEARCH_THRESHOLD) {
            switch($type) {
                case self::KANJI_TYPE:
                    $search_table = 'mk_search_terms_readings';
                    $key_type = 'reading_uid';
                    $use_priority = 1;
                    break;
                case self::READING_TYPE:
                    $search_table = 'mk_search_terms_kanjis';
                    $key_type = 'kanji_uid';
                    $use_priority = 1;
                    break;
            }
            $matches = $this->FuzzySearchByKeywordAndID($search_table, $key_type, $entry_uid, $query_string, $use_priority, $page);
        }

        return $matches;
    }

    /**
     * Search dictionary by keyword
     *
     * @param string $in_query_string
     * @param int $start
     * @param int $offset
     */
    public function SearchByKeyword($in_query_string, $page)
    {
        $query_string = $this->CleanQueryString($in_query_string);
        $type = $this->GetTypeHint($query_string);
        $search_table = '';
        $key_type = '';
        $use_priority = 0;
        switch($type) {
            case self::KANJI_TYPE:
                $search_table = 'mk_search_terms_kanjis';
                $key_type = 'kanji_uid';
                $use_priority = 1;
                break;
            case self::READING_TYPE:
                $search_table = 'mk_search_terms_readings';
                $key_type = 'reading_uid';
                $use_priority = 1;
                break;
            case self::SENSE_TYPE:
                $search_table = 'mk_search_terms_glosses';
                $key_type = 'gloss_uid';
                $use_priority = 0;
                break;
        }

        $matches = $this->FuzzySearchByKeyword($search_table, $key_type, $query_string, $use_priority, $page);

        //if one search terms table yields 0 results, then search the other
        //@TODO another strategy would be to append the results from other table and then sort. need QA to see if this is neccessary
        if($matches->count() <= self::NARROWED_SEARCH_THRESHOLD) {
            switch($type) {
                case self::KANJI_TYPE:
                    $search_table = 'mk_search_terms_readings';
                    $key_type = 'reading_uid';
                    $use_priority = 1;
                    break;
                case self::READING_TYPE:
                    $search_table = 'mk_search_terms_kanjis';
                    $key_type = 'kanji_uid';
                    $use_priority = 1;
                    break;
            }
            $matches = $this->FuzzySearchByKeyword($search_table, $key_type, $query_string, $use_priority, $page);
        }

        return $matches;
    }

    /**
     * Get single dictionary entry by entry uid
     *
     * @param int $entry_uid
     * @return Illuminate\Support\Collection
     */
    public function GetById($entry_uid)
    {
        return DB::table('mk_entries_compact')->where('entry_uid', $entry_uid)->get();
    }

    /**
     * Search dictionary by keyword. Returns similar results sorted by similarity
     *
     * @param string $search_table
     * @param string $key_type
     * @param string $query_string
     * @param bool $use_priority
     * @param int $start
     * @param int $offset
     */
    public function FuzzySearchByKeyword($search_table, $key_type, $query_string, $use_priority, $page)
    {
        //Log::info('FuzzySearchByKeywordAndID:');
        //Log::info(func_get_args());
        $use_priority = $use_priority ? 'priority DESC, ' : '';
        $priority_field = $use_priority ? "$search_table.priority, " : '';
        $matches = DB::table("$search_table")
            ->selectRaw("DISTINCT $search_table.binary_raw, $search_table.entry_uid, $search_table.$key_type, $search_table.binary_normalized, $priority_field mk_entries_compact.entry")
            ->join('mk_entries_compact', 'mk_entries_compact.entry_uid', '=', "$search_table.entry_uid")
            ->where("$search_table.binary_normalized", 'LIKE', "%{$query_string}%")
            ->orderByRaw("CASE
                                WHEN $search_table.binary_normalized LIKE ? THEN 1
                                ELSE 2
                            END,
                            $use_priority
                            CASE
                                WHEN $search_table.binary_normalized LIKE ? THEN 1
                                WHEN $search_table.binary_normalized LIKE ? THEN 2
                                WHEN $search_table.binary_normalized LIKE ? THEN 3
                                WHEN $search_table.binary_normalized LIKE ? THEN 4
                                WHEN $search_table.binary_normalized LIKE ? THEN 5
                                ELSE 6
                            END",
                ["${query_string}", "${query_string}_", "_${query_string}", "${query_string}%", "%${query_string}", "%${query_string}%"])
            ->groupByRaw("$search_table.entry_uid")
            ->offset($this->search_results_page_size * $page)
            ->limit($this->search_results_page_size)
            ->get();
        //Log::info($matches->toArray());
        return $matches;
    }

     /**
     * Search dictionary by keyword and id. Returns similar results sorted by similarity
     *
     * @param string $search_table
     * @param string $key_type
     * @param string $query_string
     * @param bool $use_priority
     * @param int $start
     * @param int $offset
     */
    public function FuzzySearchByKeywordAndID($search_table, $key_type, $entry_uid, $query_string, $use_priority, $page)
    {
        //Log::info('FuzzySearchByKeywordAndID:');
        //Log::info(func_get_args());
        $use_priority = $use_priority ? 'priority DESC, ' : '';
        $priority_field = $use_priority ? "$search_table.priority, " : '';
        $matches = DB::table("$search_table")
            ->selectRaw("DISTINCT $search_table.binary_raw, $search_table.entry_uid, $search_table.$key_type, $search_table.binary_normalized, $priority_field mk_entries_compact.entry")
            ->join('mk_entries_compact', 'mk_entries_compact.entry_uid', '=', "$search_table.entry_uid")
            ->where("$search_table.binary_normalized", 'LIKE', "%{$query_string}%")
            ->orderByRaw("CASE
                                WHEN $search_table.entry_uid = ? THEN 1
                                WHEN $search_table.binary_normalized LIKE ? THEN 2
                                ELSE 3
                            END,
                            $use_priority
                            CASE
                                WHEN $search_table.binary_normalized LIKE ? THEN 1
                                WHEN $search_table.binary_normalized LIKE ? THEN 2
                                WHEN $search_table.binary_normalized LIKE ? THEN 3
                                WHEN $search_table.binary_normalized LIKE ? THEN 4
                                WHEN $search_table.binary_normalized LIKE ? THEN 5
                                ELSE 6
                            END",
                ["${entry_uid}", "${query_string}", "${query_string}_", "_${query_string}", "${query_string}%", "%${query_string}", "%${query_string}%"])
            ->groupByRaw("$search_table.entry_uid")
            ->offset($this->search_results_page_size * $page)
            ->limit($this->search_results_page_size)
            ->get();
        //Log::info($matches->toArray());
        return $matches;
    }
}
