<?php

namespace App\Helpers;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class StringHelpers
{
    const USER_INPUT_SEP_CHAR = '⚔⚘♷';

    const CHAR_TYPE_KANJI = "kanji";
    const CHAR_TYPE_KANJI_LIKE = "kanji_like"; //kanji with full/half width characters eg ＡＢＣ順, Ｎ響 or latin letters/numbers
    //full/half width characters normalize to latin lowercase latin letters
    const CHAR_TYPE_HIRAGANA = "hiragana";
    const CHAR_TYPE_KATAKANA = "katakana";
    const CHAR_TYPE_HALFFULL_WIDTH = "halffull_width";
    const CHAR_TYPE_CJK_SYMBOLS = "cjk_symbols";
    const CHAR_TYPE_NON_OTHER = "other";
    const CHAR_TYPE_MIXED = "mixed";
    const CHAR_TYPE_LATIN = "latin";

    const KANJI_RANGE = [0x4E00, 0x9FFF];
    const HIRAGANA_RANGE = [0x3040, 0x309F];
    const KATAKANA_RANGE = [0x30A0, 0x30FF];
    const CJK_SYMBOLS_RANGE = [0x3000, 0x303F];
    const HALFFUll_WIDTH_RANGE = [0xFF00, 0xFFEF];
    const LATIN_LOWERCASE_RANGE = [0x0061, 0x007A];
    const LATIN_UPPERCASE_RANGE = [0x0041, 0x005A];
    const LATIN_NUMBERS_RANGE = [0x0030, 0x0039];

    public static function getCJKType($char): string
    {
        $ord = mb_ord($char);
        if($ord > self::KANJI_RANGE[0] && $ord < self::KANJI_RANGE[1] ) {
            return self::CHAR_TYPE_KANJI;
        } else if ($ord > self::HIRAGANA_RANGE[0] && $ord < self::HIRAGANA_RANGE[1]) {
            return self::CHAR_TYPE_HIRAGANA;
        } else if ($ord > self::KATAKANA_RANGE[0] && $ord < self::KATAKANA_RANGE[1]) {
            return self::CHAR_TYPE_KATAKANA;
        } else if ($ord > self::CJK_SYMBOLS_RANGE[0] && $ord < self::CJK_SYMBOLS_RANGE[1]) {
            return self::CHAR_TYPE_CJK_SYMBOLS;
        } else if ($ord > self::HALFFUll_WIDTH_RANGE[0] && $ord < self::HALFFUll_WIDTH_RANGE[1]) {
            return self::CHAR_TYPE_HALFFULL_WIDTH;
        } else if ($ord > self::LATIN_LOWERCASE_RANGE[0] && $ord < self::LATIN_LOWERCASE_RANGE[1]) {
            return self::CHAR_TYPE_LATIN;
        } else if ($ord > self::LATIN_UPPERCASE_RANGE[0] && $ord < self::LATIN_UPPERCASE_RANGE[1]) {
            return self::CHAR_TYPE_LATIN;
        } else if ($ord > self::LATIN_NUMBERS_RANGE[0] && $ord < self::LATIN_NUMBERS_RANGE[1]) {
            return self::CHAR_TYPE_LATIN;
        } else {
            return self::CHAR_TYPE_NON_OTHER;
        }
    }

    // are all chars in string of one CJK type?
    public static function checkCJKTypeUniformity($input): string
    {
        $mbchars = mb_str_split($input);
        $cjkType = "";
        $i = -1;
        foreach($mbchars as $mbchar) {
            $i++;
            if ($i === 0 ) {
                $cjkType = self::getCJKType($mbchar);
                continue;
            } else {
                $thisType = self::getCJKType($mbchar);
                if(self::isCJKType($cjkType, self::CHAR_TYPE_LATIN)) {
                    if(self::isCJKType($thisType, self::CHAR_TYPE_HALFFULL_WIDTH) || self::isCJKType($thisType, self::CHAR_TYPE_KANJI) || $mbchar === '々') {
                        $cjkType = self::CHAR_TYPE_KANJI_LIKE;
                    }
                }
                else if(self::isCJKType($cjkType, self::CHAR_TYPE_KANJI) && self::isCJKType($thisType, self::CHAR_TYPE_HALFFULL_WIDTH) || $mbchar === '々') {
                    $cjkType = self::CHAR_TYPE_KANJI_LIKE;
                }
                else if(self::isCJKType($cjkType, self::CHAR_TYPE_HALFFULL_WIDTH) && self::isCJKType($thisType, self::CHAR_TYPE_KANJI) || $mbchar === '々') {
                    $cjkType = self::CHAR_TYPE_KANJI_LIKE;
                }
                else if(self::isCJKType($cjkType, self::CHAR_TYPE_KANJI_LIKE)) {
                    if(!(self::isCJKType($thisType, self::CHAR_TYPE_HALFFULL_WIDTH) || self::isCJKType($thisType, self::CHAR_TYPE_KANJI) || $mbchar === '々')) {
                        return self::CHAR_TYPE_MIXED;
                    }
                }
                else if ( strcmp($cjkType, $thisType) !== 0) {
                    return self::CHAR_TYPE_MIXED;
                }
            }
        }
        return $cjkType;
    }

    public static function isCJKType(string $input, string $type): bool
    {
        return strcmp($input, $type) === 0;
    }

    public static function randomFilename()
    {
        return Str::random(30);
    }

    /**
     * Converts text to indexable form by removing whitespace and performing unicode normalization.
     *
     * @return string
     */
    public static function makeSearchableText(string $text): string
    {
        return StringHelpers::removeNonAlphaNum(StringHelpers::normalizeText($text, true));
    }

    /**
     * Converts text to indexable form that contains only kanji
     *
     * @return string
     */
    public static function makeSearchableTextKanjiOnly(string $text): string
    {
        return StringHelpers::removeNonAlphaNum(StringHelpers::convertToKanji(StringHelpers::normalizeText($text, true)));
    }

    /**
     * Converts text to indexable form that contains only kana
     *
     * @return string
     */
    public static function makeSearchableTextKanaOnly(string $text): string
    {
        return StringHelpers::removeNonAlphaNum(StringHelpers::convertToFurigana(StringHelpers::normalizeText($text, true)));
    }

    public static function normalizeText(string $text, bool $case_fold = false): string
    {
        $normalized_text = \Normalizer::normalize(trim($text), \Normalizer::FORM_KC);
        if($case_fold) {
            return mb_convert_case($normalized_text, MB_CASE_LOWER);
        }
        return $normalized_text;
    }

    public static function reduceTextWithSplit(string $text): string
    {
        $text_substrings = explode('*', trim($text));
        $text_substrings_reduced = [];
        foreach($text_substrings as $text_substring) {
            $text_substrings_reduced[] = mb_ereg_replace("[^\w\d]", "", $text_substring);
        }
        return implode('*', $text_substrings_reduced);
    }

    /**
     * Remove furigana markup
     * Eg: {感染:かんせん}がみられる{市民:しみん} -> 感染がみられる市民
     *
     * @return string
     */
    public static function convertToKanji(string $text): string
    {
        return mb_ereg_replace("\{([\w\d]*):([\w\d]*)\}", "\\1", $text);
    }

    /**
     * Remove whitespace
     *
     * @return string
     */
    public static function removeNonAlphaNum(string $text): string
    {
        return mb_ereg_replace("[^\w\d\s]", "", $text);
    }


    /**
     * Replace kanji with kana (requires a furigana string)
     *
     * @return string
     */
    public static function convertToFurigana(string $text): string
    {
        return mb_ereg_replace("\{([\w\d]*):([\w\d]*)\}", "\\2", $text);
    }

    /**
     * Converts input path string with OS-independent path separators
     *
     * @return string
     */
    public static function normalizePathSeperators($path, $absolute_path = false): string
    {
        $result = str_replace('\\', DIRECTORY_SEPARATOR, trim($path, " \t\n\r\x0B/\\"));
        $result = str_replace('/', DIRECTORY_SEPARATOR, $result);
        if($absolute_path) $result = self::makePathAboslute($result);
        return $result;
    }

    /**
     * Concatenate strings into a well-formed path
     *
     * @return string
     */
    public static function makePath(array $components): string
    {
        $path = array_reduce($components, function ($last, $current) {
            if(empty($current)) {
                $result = $last;
            } else if( strcmp($current,'/') == 0 || strcmp($current,'\\') == 0 || strcmp($current, DIRECTORY_SEPARATOR) == 0) {
                $result = empty($last) ? $current : $last . DIRECTORY_SEPARATOR;
            } else {
                $current = trim($current, " \t\n\r\0\x0B");
                $result = empty($last) ? $current : rtrim($last, "/\\".DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . ltrim($current, "/\\".DIRECTORY_SEPARATOR);
            }
            return $result;
        });
        return StringHelpers::normalizePathSeperators($path);
    }

    public static function makePathAboslute($path, $prefix = DIRECTORY_SEPARATOR): string
    {
        $volume_prefix_matches = preg_match('/^[a-z]{1}:/i', $path);
        if(!empty($volume_prefix_matches)) return $path;
        return $prefix . ltrim($path, DIRECTORY_SEPARATOR);
    }

    /**
     * Get type hint kanji, kana, or english
     *
     * @param string $input_word
     * @return int
     */
    public static function hasKanji($input_word)
    {
        for($i=0; $i<mb_strlen($input_word); $i++) {
            $ord = mb_ord(mb_substr($input_word, $i, 1));
            if($ord > self::KANJI_RANGE[0] && $ord < self::KANJI_RANGE[1] ) {
                return true;
            }
        }

        return false;
    }


    /**
     * Get type hint kanji, kana, or english
     *
     * @param string $input_word
     * @return int
     */
    public static function isOnlyKana($input_word)
    {
        for($i=0; $i<mb_strlen($input_word); $i++) {
            $ord = mb_ord(mb_substr($input_word, $i, 1));
            if(!(($ord > self::KATAKANA_RANGE[0] && $ord < self::KATAKANA_RANGE[1]) ||
                ($ord > self::HIRAGANA_RANGE[0] && $ord < self::HIRAGANA_RANGE[1])) ) {
                return false;
            }
        }

        return true;
    }

    public static function katakanaToHiragana(string $katakana): string
    {
        return mb_convert_kana($katakana, 'c');
    }

    public static function testTokenizeFurigana()
    {
        $testCases = [
            ['如何なる場合でも', 'いかなるばあいでも'],
            ['いかなる場合でも', 'いかなるばあいでも'],
            ['ＡＢＣ順', 'エービーシーじゅん'],
            ['悪どい', 'あくどい'],
            ['お歯黒', 'おはぐろ'],
            ['鉄漿', 'てっしょう'],
            ['船便', 'ふなびん'],
            ['Ｎ響ぴら', 'エヌきょうぴら'],
            ['カタ響', 'かたきょう'],
            ['あ・うんの呼吸', 'あうんのこきゅう'],
            ['阿吽の呼吸', 'あうんのこきゅう'],
            ['忌ま忌ましい', 'いまいましい'],
            ['〃', 'おなじ'],
            ['Ｑ＆Ａ形式', 'キューアンドエーけいしき'],
            ['カノン砲', 'カノンほう'],
            ['隠しカメラ', 'かくしカメラ'],
            ['アメリカ合衆国', 'アメリカがっしゅうこく'],
            ['音響カプラ', 'おんきょうカプラ'],
            ['蛙の子はカエル', 'かえるのこはかえる'],
            ['グループ分離キャラクタ', 'グループぶんりキャラクタ'],
            ['翌々年', 'よくよくねん'],
            ['忌々しい', 'いまいましい'],
            ['侃々諤々', 'かんかんがくがく'],
            ['点々', 'ちょぼちょぼ'],
            ['茶々を入れる', 'ちゃちゃをいれる']
        ];

        foreach($testCases as $testCase) {
            Log::info($testCase[0]);
            $ruby = StringHelpers::tokenizeFurigana($testCase[0], $testCase[1], true);
            Log::info(print_r($ruby,true));
            Log::info("--------------------------------------------");
        }
    }

    public static function tokenizeFurigana(string $kanjiInput, string $readingInput) {
        $inputType = StringHelpers::checkCJKTypeUniformity($kanjiInput);
        if(!StringHelpers::hasKanji($kanjiInput) || StringHelpers::isCJKType($inputType, StringHelpers::CHAR_TYPE_KANJI) || StringHelpers::isCJKType($inputType, StringHelpers::CHAR_TYPE_CJK_SYMBOLS)) {
            return [[
                'base' => $kanjiInput,
                'furigana' => $readingInput
            ]];
        }
        $hiraganas_range = '\\x{'.dechex(StringHelpers::HIRAGANA_RANGE[0]).'}-\\x{'.dechex(StringHelpers::HIRAGANA_RANGE[1]).'}';
        //$katakanas_range = '\\x{'.dechex(StringHelpers::KATAKANA_RANGE[0]).'}-\\x{'.dechex(StringHelpers::KATAKANA_RANGE[1]).'}';
        $katakanas_range = 'ー゠-ヺ';
        $kanjis_range = '\\x{'.dechex(StringHelpers::KANJI_RANGE[0]).'}-\\x{'.dechex(StringHelpers::KANJI_RANGE[1]).'}';
        $hfwidth_range = '\\x{'.dechex(StringHelpers::HALFFUll_WIDTH_RANGE[0]).'}-\\x{'.dechex(StringHelpers::HALFFUll_WIDTH_RANGE[1]).'}';
        $cjk_symbols_range = '\\x{'.dechex(StringHelpers::CJK_SYMBOLS_RANGE[0]).'}-\\x{'.dechex(StringHelpers::CJK_SYMBOLS_RANGE[1]).'}';
        $special_symbols = ['・'];
        $special_symbols_range = implode($special_symbols);
        $matches = [];
        $pattern = "([{$special_symbols_range}]+)|([{$cjk_symbols_range}]+)|([{$hiraganas_range}{$katakanas_range}]+)|([々{$hfwidth_range}{$kanjis_range}]+)";
        $tokens = preg_match_all("/$pattern/u", $kanjiInput, $matches);

        $feed = $readingInput;
        $patt = implode('|', $matches[0]);
        foreach($matches[0] as $token) {
            $tokentype = StringHelpers::checkCJKTypeUniformity($token);
            if(in_array($tokentype, $special_symbols) || StringHelpers::isCJKType($tokentype, StringHelpers::CHAR_TYPE_CJK_SYMBOLS)) {
                continue;
            }
            if(!StringHelpers::isCJKType($tokentype, StringHelpers::CHAR_TYPE_KANJI)) {
                $token_hiragana = StringHelpers::katakanaToHiragana($token);
                if(mb_strlen($token_hiragana) !== mb_strlen($token)) {
                    throw new \Error("Reading input was converted from katakana to hiragana for parsing, but the character length of the string changed. KanjiInput = $kanjiInput; ReadingInput: $readingInput");
                }
                $feed_hiragana = StringHelpers::katakanaToHiragana($feed);
                if(mb_strlen($feed_hiragana) !== mb_strlen($feed)) {
                    throw new \Error("Reading input was converted from katakana to hiragana for parsing, but the character length of the string changed. KanjiInput = $kanjiInput; ReadingInput: $readingInput");
                }
                $tokenIndex = mb_strpos($feed_hiragana, $token_hiragana); //find the token boundaries of hiraganafied strings
                if($tokenIndex === false) continue;
                $first = mb_substr($feed, 0, $tokenIndex);
                $second = mb_substr($feed, $tokenIndex + mb_strlen($token));
                $feed = $first . '*' . $second;
            }
        }
        $furiganas = mb_split('\*', $feed);
        $furiganas = array_filter($furiganas, function($split) { return !empty($split);});

        $results = [];
        foreach($matches[0] as $token) {
            $jpToken = ['base' => $token];
            $tokentype = StringHelpers::checkCJKTypeUniformity($token);
            if(StringHelpers::isCJKType($tokentype, StringHelpers::CHAR_TYPE_KANJI) || StringHelpers::isCJKType($tokentype, StringHelpers::CHAR_TYPE_KANJI_LIKE) || StringHelpers::isCJKType($tokentype, StringHelpers::CHAR_TYPE_CJK_SYMBOLS)) {
                $jpToken['furigana'] = array_shift($furiganas);
            }
            $results[] = $jpToken;
        }
        return $results;
    }

}
