<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use App\Helpers\VocabularyQueryParams;
use App\Helpers\VocabularyQueryResult;
use App\Models\User;
use App\Models\QueryInfo;
use App\Helpers\StringHelpers;
use Carbon\Carbon;
use App\Helpers\QueryParams;

class Vocabulary extends Model
{
    use HasFactory;

    const MAX_VOCABULARY = 120000;

    const STATUS_UNFAMILIAR = 'unfamiliar';
    const STATUS_LEARNING = 'learning';
    const STATUS_REVIEWING = 'reviewing';
    const STATUS_MAINTAINING = 'maintaining';
    const STATUS_MASTERED = 'mastered';
    const VOCABULARY_STATUSES = [self::STATUS_UNFAMILIAR, self::STATUS_LEARNING, self::STATUS_REVIEWING, self::STATUS_MAINTAINING, self::STATUS_MASTERED];

    const VOCABULARY_STATUS_PERIODS = [
        self::STATUS_UNFAMILIAR => [
            'next_quiz' => 3,
            'block' => 1
        ],
        self::STATUS_LEARNING => [
            self::STATUS_UNFAMILIAR => 30,
            self::STATUS_REVIEWING => 14,
            'next_quiz' => 7,
            'block' => 1
        ],
        self::STATUS_REVIEWING => [
            self::STATUS_LEARNING => 60,
            self::STATUS_MAINTAINING => 40,
            'next_quiz' => 20,
            'block' => 7
        ],
        self::STATUS_MAINTAINING => [
            self::STATUS_REVIEWING => 180,
            self::STATUS_MASTERED => 120,
            'next_quiz' => 50,
            'block' => 25
        ],
        self::STATUS_MASTERED => [
            self::STATUS_MAINTAINING => 300,
            'next_quiz' => 280,
            'block' => 50
        ]
    ];

    static function getMaxVocabLimit(User $user = null): int
    {
        // return a constant here, but in the future may be adjusted per user
        // TODO give a message to users when they are near their vocab quota, to increase their quota
        return self::MAX_VOCABULARY;
    }

    /**
     * Query vocabulary given parameters
     *
     * @param VocabularyQueryParams $query_params
     * @param User $user
     * @param bool $auto_page If true and the page number is too high, this function will automatically change the page number so that vocabs are returned
     * @param QueryInfo $query_info
     *
     * @return VocabularyQueryResult
     */
    static function getVocabulary(VocabularyQueryParams $query_params, User $user, bool $auto_page = true,  QueryInfo $query_info = null, $stringify_audio = false,
        int $query_type = QueryParams::DATA_TYPE_REGULAR): VocabularyQueryResult
    {
        $audio_dir = $user->getAudioFileDirectory(true);

        //Log::info('Vocabulary::getVocabulary() --- query params');
        //Log::info(print_r($query_params,true));

        $vocabulary_query = DB::table('vocabularies');

        switch($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $vocabulary_query->selectRaw('vocabularies.id AS vocab_id, vocabularies.created_at, vocabularies.touched, vocabularies.status, vocabularies.last_quiz, vocabularies.no_quiz,
                    audio_files.file_name, audio_files.id AS audio_id');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $vocabulary_query->selectRaw('vocabularies.id AS vocab_id, vocabularies.created_at, vocabularies.touched, vocabularies.status, vocabularies.last_quiz, vocabularies.no_quiz,
                    audio_files.file_name, audio_files.id AS audio_id');
                break;
        }

        $time_field = $query_params->use_server_time ? 'vocabularies.touched' : 'vocabularies.created_at';
        if(!empty($query_params->date_from)) {
            $vocabulary_query->where($time_field, '>=', (new Carbon($query_params->date_from))->timestamp);
        }
        if(!empty($query_params->date_to)) {
            $vocabulary_query->where($time_field, '<=', (new Carbon($query_params->date_to))->timestamp);
        }

        $order_column = 'touched';
        switch($query_params->column) {
            case VocabularyQueryParams::COLUMN_DATE_CREATED: $order_column = 'vocabularies.touched'; break;
            case VocabularyQueryParams::COLUMN_JAPANESE:
                $head_column = 'text_searchable_kana_only';
                // TODO
                if (StringHelpers::hasKanji('')) {
                    $head_column = 'heads.text_searchable_kanji_only';
                }
                $vocabulary_query->select("heads.$head_column");
                $vocabulary_query->leftJoin("heads", "vocabularies.id", "=", "heads.vocabulary_id");
                $order_column = "heads.$head_column";
                break;
            case VocabularyQueryParams::COLUMN_TRANSLATION:
                // TODO
                break;
            case VocabularyQueryParams::COLUMN_TIMES_QUIZZED: $order_column = 'vocabularies.times_quizzed'; break;
            case VocabularyQueryParams::COLUMN_LAST_QUIZZED: $order_column = 'vocabularies.last_quizzed'; break;
        }
        $vocabulary_query->where('vocabularies.user_id', $user->id)
            ->leftJoin("audio_files", "vocabularies.id", "=", "audio_files.vocabulary_id");
        $vocabulary_query->orderBy($order_column, $query_params->order);

        if(!empty($query_info)) {
            if($query_info->selection) {
                //TODO join with query_states
            }
        }

        $total_count = 0;
        if(!empty($query_info) && !empty($search_params['use_cache'])) {
            $total_count = $query_info->results_count;
        } else {
            $total_count = $vocabulary_query->count();
        }

        $page = $query_params->page;
        $start = $query_params->page * $query_params->page_size;
        $taken = $query_params->page_size;

        if($auto_page) {
            if($start >= $total_count) {
                $page = intdiv($total_count,$query_params->page_size);
                $start = $page * $query_params->page_size;
            }
        }

        $vocabularies_raw = $vocabulary_query->skip($start)->take($taken)->get();
        $taken = count($vocabularies_raw);

        $vocab_ids = array();
        $vocabularies = array();
        foreach($vocabularies_raw as &$vocabulary) {
            $vocabulary->no_quiz = boolval($vocabulary->no_quiz);
            $vocab_ids[] = $vocabulary->vocab_id;
            $vocabulary->translations = [];
            $vocabulary->examples = [];
            $vocabulary->postags = [];
            $vocabulary->tags = [];
            $vocabulary->liebiaos = [];
            $vocabulary->variants = [];
            if($vocabulary->file_name) {
                $vocabulary->audio_file = [
                    'vocab_id' => $vocabulary->audio_id,
                    "file_name" => $vocabulary->file_name
                ];
                if($stringify_audio) {
                    $audio_path_relative = StringHelpers::makePath([$audio_dir, $vocabulary->audio_file['file_name']]);
                    $vocabulary->audio_file["as_blob"] = base64_encode( Storage::read($audio_path_relative));
                }
            }
            // unset($vocabulary->file_name);
            // unset($vocabulary->audio_id);
            if($query_type == QueryParams::DATA_TYPE_INDEXED) {
                $vocabulary->is_tent = false;
                // unset($vocabulary->modified_ts_server);
            } else if($query_type == QueryParams::DATA_TYPE_REGULAR) {
                // unset($vocabulary->created_at_ts);
            }
            $vocabularies[(int)$vocabulary->vocab_id] = $vocabulary;
        }
        unset($vocabularies_raw);

        //Log::info($vocab_ids);

        $translations_query = DB::table('translations');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $translations_query->selectRaw('id AS sent_id, vocabulary_id, text_raw, text_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $translations_query->selectRaw('id AS sent_id, vocabulary_id, text_raw');
                break;
        }
        $translations = $translations_query->whereIn('vocabulary_id', $vocab_ids)->get();

        $heads_query = DB::table('heads');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $heads_query->selectRaw('id AS sent_id, vocabulary_id, variant, text_raw, text_searchable_kanji_only, text_searchable_kana_only');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $heads_query->selectRaw('id AS sent_id, vocabulary_id, variant, text_raw');
                break;
        }
        $heads = $heads_query->whereIn('vocabulary_id', $vocab_ids)->get();

        $examples_query = DB::table('examples');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $examples_query->selectRaw('id AS sent_id, vocabulary_id, translation_raw, text_raw, text_searchable_kanji_only, text_searchable_kana_only, translation_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $examples_query->selectRaw('id AS sent_id, vocabulary_id, text_raw, translation_raw');
                break;
        }
        $examples = $examples_query->whereIn('vocabulary_id', $vocab_ids)->get();

        $postags_query = DB::table('postag_vocabulary')->select('postag_vocabulary.vocabulary_id', 'postag_vocabulary.postag_id AS id');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                //
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $postags_query->addSelect('postags.title', 'postags.description', 'postags.category');
                break;
        }
        $postags_query->join("postags", 'postag_vocabulary.postag_id', '=', 'postags.id');
        $postags = $postags_query->whereIn('postag_vocabulary.vocabulary_id', $vocab_ids)->get();

        $tags_query = DB::table('tag_vocabulary')->selectRaw('tag_vocabulary.vocabulary_id, tag_vocabulary.tag_id');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                //
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $tags_query->addSelect('tags.title', 'tags.description', 'tags.created_at');
                break;
        }
        $tags_query->join('tags', 'tag_vocabulary.tag_id', '=', 'tags.id');
        $tags = $tags_query->whereIn('tag_vocabulary.vocabulary_id', $vocab_ids)->get();

        $liebiaos_query = DB::table('liebiao_vocabulary')->select('liebiao_vocabulary.vocabulary_id', 'liebiao_vocabulary.liebiao_id');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                //
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $liebiaos_query->addSelect('liebiaos.title', 'liebiaos.created_at', 'liebiaos.description', 'liebiaos.vocabulary_count', 'liebiaos.parent_id',
                'liebiaos.total_quizzed', 'liebiaos.last_quizzed');
                $liebiaos_query->join('liebiaos', 'liebiao_vocabulary.liebiao_id', '=', 'liebiaos.id');
                break;
        }
        $liebiaos = $liebiaos_query->whereIn('liebiao_vocabulary.vocabulary_id', $vocab_ids)->get();

        $notes_query = DB::table('notes');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $notes_query->selectRaw('id AS sent_id, vocabulary_id, text_raw, text_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $notes_query->selectRaw('id AS sent_id, vocabulary_id, text_raw');
                break;
        }
        $notes = $notes_query->whereIn('vocabulary_id', $vocab_ids)->get();

        $hints_query = DB::table('hints');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $hints_query->selectRaw('id AS sent_id, vocabulary_id, text_raw, text_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $hints_query->selectRaw('id AS sent_id, vocabulary_id, text_raw');
                break;
        }
        $hints = $hints_query->whereIn('vocabulary_id', $vocab_ids)->get();

        foreach($hints as &$hint) {
            $vocabularies[$hint->vocabulary_id]->hint = $hint;
            unset($hint->vocabulary_id);
        }

        foreach($notes as &$note) {
            $vocabularies[$note->vocabulary_id]->note = $note;
            // unset($note->vocabulary_id);
        }

        foreach($heads as &$head) {
            if($head->variant) {
                $vocabularies[$head->vocabulary_id]->variants[] = $head;
            } else {
                $vocabularies[$head->vocabulary_id]->head = $head;
            }
            // unset($head->variant);
            // unset($head->vocabulary_id);
        }

        foreach($translations as &$translation) {
            $vocabularies[$translation->vocabulary_id]->translations[] = $translation;
            // unset($translation->vocabulary_id);
        }

        foreach($examples as &$example) {
            $vocabularies[$example->vocabulary_id]->examples[] = $example;
            // unset($example->vocabulary_id);
        }

        foreach($postags as &$postag) {
            switch ($query_type) {
                case QueryParams::DATA_TYPE_INDEXED:
                    $vocabularies[$postag->vocabulary_id]->postags[] = $postag->id;
                    break;
                case QueryParams::DATA_TYPE_REGULAR:
                    $vocabularies[$postag->vocabulary_id]->postags[] = $postag;
                    // unset($postag->vocabulary_id);
                    break;
            }
        }

        foreach($tags as &$tag) {
            switch ($query_type) {
                case QueryParams::DATA_TYPE_INDEXED:
                    $tag->is_tent = false;
                    $vocabularies[$tag->vocabulary_id]->tags[] = $tag->tag_id;
                    break;
                case QueryParams::DATA_TYPE_REGULAR:
                    $vocabularies[$tag->vocabulary_id]->tags[] = $tag;
                    // unset($tag->vocabulary_id);
                    break;
            }
        }

        foreach($liebiaos as &$liebiao) {
            switch ($query_type) {
                case QueryParams::DATA_TYPE_INDEXED:
                    $liebiao->is_tent = false;
                    $vocabularies[$liebiao->vocabulary_id]->liebiaos[] = $liebiao->liebiao_id;
                    break;
                case QueryParams::DATA_TYPE_REGULAR:
                    $vocabularies[$liebiao->vocabulary_id]->liebiaos[] = $liebiao;
                    // unset($liebiao->vocabulary_id);
                    break;
            }
        }

        //Log::info(print_r($vocabularies,true));
        $vocabularies = array_values($vocabularies);

        return new VocabularyQueryResult(
            (int) $total_count,
            (int) $taken,
            (int) $page,
            $vocabularies
        );
    }
}
