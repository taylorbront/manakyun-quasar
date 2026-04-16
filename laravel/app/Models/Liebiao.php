<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Models\User;
use App\Models\Vocabulary;
use Carbon\Carbon;
use Illuminate\Console\Command;
use App\Helpers\LiebiaoQueryParams;
use App\Helpers\QueryParams;
use App\Helpers\QueryResult;
use App\Helpers\StringHelpers;

class Liebiao extends Model
{
    use HasFactory;

    const MAX_LIEBIAOS = 2000;

    const SORT_COLUMN_CREATED_AT = 'created_at';
    const SORT_COLUMN_TITLE = 'title';
    const SORT_COLUMN_LAST_QUIZZED = 'last_quizzed';
    const SORT_COLUMN_TOTAL_QUIZZED = 'total_quizzed';
    const SORT_COLUMN_TOTAL = 'total';
    const SORT_COLUMNS = [self::SORT_COLUMN_TOTAL, self::SORT_COLUMN_TOTAL_QUIZZED, self::SORT_COLUMN_LAST_QUIZZED, self::SORT_COLUMN_TITLE, self::SORT_COLUMN_CREATED_AT ];

    static function getMaxLiebiaoLimit(User $user = null): int
    {
        return self::MAX_LIEBIAOS;
    }

    /**
     * Query vocabulary given parameters
     *
     * @param QueryParams $query_params
     * @param User $user
     * @param bool $auto_page If true and the page number is too high, this function will automatically change the page number so that vocabs are returned
     * @param QueryInfo $query_info
     *
     * @return VocabularyQueryResult
     */
    static function getLiebiaos(LiebiaoQueryParams $query_params, User $user, bool $auto_page = true, int $query_type = QueryParams::DATA_TYPE_REGULAR): QueryResult
    {
        $liebiao_query = DB::table('liebiaos');
        switch ($query_type) {
            case QueryParams::DATA_TYPE_INDEXED:
                $liebiao_query->selectRaw('id AS liebiao_id, parent_id, title, description, do_quiz, touched, last_quizzed, total_quizzed, vocabulary_count, title_searchable');
                break;
            case QueryParams::DATA_TYPE_REGULAR:
                $liebiao_query->selectRaw('id AS liebiao_id, parent_id, title, description, do_quiz, created_at, touched, last_quizzed, total_quizzed, vocabulary_count');
                break;
        }
        $liebiao_query->where('user_id', $user->id);

        $time_field = $query_params->use_server_time ? 'liebiaos.touched' : 'liebiaos.created_at';
        if(!empty($query_params->date_from)) {
            $liebiao_query->where($time_field, '>=', (new Carbon($query_params->date_from))->timestamp);
        }
        if(!empty($query_params->date_to)) {
            $liebiao_query->where($time_field, '<=', (new Carbon($query_params->date_to))->timestamp);
        }

        $total_count = $liebiao_query->count();

        $page = $query_params->page;
        $start = $query_params->page * $query_params->page_size;
        $taken = $query_params->page_size;

        if($auto_page) {
            if($start >= $total_count) {
                $page = intdiv($total_count,$query_params->page_size);
                $start = $page * $query_params->page_size;
            }
        }

        $liebiaos_raw = $liebiao_query->skip($start)->take($taken)->get();
        $taken = count($liebiaos_raw);

        return new QueryResult(
            (int) $total_count,
            (int) $taken,
            (int) $page,
            $liebiaos_raw
        );
    }

    //path separated list path can be exploded to tree structure used for createLiebiaosFromList
    public static function pathToTree(string $separator = ">", string $pathtext)
    {
        $liebioas_array = explode($separator, $pathtext);
        $liebiaos_tree = new \stdClass();
        $parent_liebiao =& $liebiaos_tree;
        for($i = 0; $i < count($liebioas_array); $i++) {
            if($i == 0) {
                $parent_liebiao->name = trim($liebioas_array[0]);
            } else {
                $liebiao_child = new \stdClass();
                $liebiao_child->name = trim($liebioas_array[$i]);
                $parent_liebiao->children = [$liebiao_child];
                $parent_liebiao =& $parent_liebiao->children[0]; // the reference behavior of arrays is defined in an element-by-element basis
            }
        }

        return $liebiaos_tree;
    }


    /**
     * Find a liebiao
     *
     * @param User $user
     * @param string $title the raw title
     * @param int $parent_id the parent_id of the liebiao (liebiao's are unique among their siblings)
     *
     * @return mixed id of found liebiao, or null
     */
    public static function getLiebiao(User $user, string $title, int $parent_id = 0)
    {
        $liebiao_query = DB::table('liebiaos')->where('user_id', $user->id)
            ->where('title_searchable', StringHelpers::makeSearchableText($title));
        if ($parent_id > 0) {
            $parent_id = $liebiao_query->where('parent_id', $parent_id);
        }
        $liebiao_result = $liebiao_query->first();
        return $liebiao_result->id ?? null;
    }

    //https://levelup.gitconnected.com/nested-sets-and-alias-paths-performant-trees-for-websites-with-mysql-d7ad4e4a8b4
    public static function makeLiebiao(User $user, array $liebiao_data): int
    {
        // Log::info('makeLiebiao');
        // Log::info(print_r($liebiao_data,true));
        if (!array_key_exists('title', $liebiao_data)) {
            throw new \Error('New liebiao data must have title');
        }

        $reduced_title = StringHelpers::makeSearchableText($liebiao_data['title']);
        $now = Carbon::now();
        $new_liebiao_data = [
            "user_id" => $user->id,
            "title" => StringHelpers::normalizeText($liebiao_data['title']),
            'do_quiz' => $liebiao_data['do_quiz'] ?? true,
            'description' => $liebiao_data['description'] ?? '',
            "title_searchable" => $reduced_title,
            'created_at' => $now,
            'updated_at' => $now,
            'touched' => $now->timestamp,
        ];

        if(array_key_exists('parent_id', $liebiao_data) && $liebiao_data['parent_id'] > 0) {
            $new_left = 0;
            $new_right = 0;
            $insertion_index = DB::table('liebiaos')->where('user_id', $user->id)->where("parent_id", $liebiao_data['parent_id'])->max("rgt");

            // all nodes downstream to the new node need their rgt & lft incremented
            if(!empty($insertion_index)) { // parent node has children, insertion index is after child right
                $new_left = $insertion_index + 1;
                $new_right = $new_left + 1;
                DB::table('liebiaos')->where('user_id', $user->id)->where("rgt", ">", $insertion_index)->increment("rgt", 2);
                DB::table('liebiaos')->where('user_id', $user->id)->where("lft", ">", $insertion_index)->increment("lft", 2);
            } else { // parent node has no childre, insertion index is right of parent
                $parent = DB::table('liebiaos')->where("id", $liebiao_data['parent_id'])->first();
                $insertion_index = $parent->rgt;
                $new_left = $insertion_index;
                $new_right = $new_left + 1;
                DB::table('liebiaos')->where('user_id', $user->id)->where("rgt", ">=", $insertion_index)->increment("rgt", 2);
                DB::table('liebiaos')->where('user_id', $user->id)->where("lft", ">", $insertion_index)->increment("lft", 2);
            }

            $new_liebiao_data = array_merge($new_liebiao_data, [
                "lft" => $new_left,
                "rgt" => $new_right,
                "parent_id" => $liebiao_data['parent_id'],
            ]);
        } else {
            $highest_rgt = DB::table('liebiaos')->where('user_id', $user->id)->max("rgt");
            $new_liebiao_data = array_merge($new_liebiao_data, [
                "lft" => $highest_rgt + 1,
                "rgt" => $highest_rgt + 2,
            ]);
        }

        $liebiao_id = DB::table('liebiaos')->insertGetId($new_liebiao_data);

        return $liebiao_id;
    }

    /**
     * Iterates over a structure of liebiaos, and for each liebaio, if it doesnt exist creates it.
     *
     * @param User $user User model
     * @param mixed $liebiaos array or object, see app/storage/seeders/test/testLiebiaos.json for format
     *
     * @return int The id of the last liebiao found or created (Beware: may possible be the last of multiple children created)
     */
    public static function createLiebiaosFromTree(User $user, $liebiaos, int $in_parent_id = 0): int
    {
        $last_id = 0;
        $parent_liebiao_id = Liebiao::getLiebiao($user, $liebiaos->name, $in_parent_id);
        if (empty($parent_liebiao_id)) {
            $parent_liebiao_id = Liebiao::makeLiebiao($user, ['title' => $liebiaos->name, 'parent_id' => $in_parent_id]);
        }
        $last_id = $parent_liebiao_id;
        if (!empty($liebiaos->children)) {
            foreach($liebiaos->children as $child_liebiao) {
                $last_id = Liebiao::createLiebiaosFromTree($user, $child_liebiao, $parent_liebiao_id);
            }
        }

        return $last_id;
    }

    public static function deleteBranch($user_id, $liebiao_id)
    {
        $root = Liebiao::where('id', $liebiao_id)->first();
        $numChildren = intdiv($root->rgt - $root->lft - 1, 2);
        $rootRgt = $root->rgt;
        $rootLft = $root->lft;
        $ids_to_delete = [$root->id];

        $liebiaos = Liebiao::where('lft', '>=', $root->lft)->where('rgt', '<=', $root->rgt)->get();
        foreach($liebiaos as $liebiaoNode) {
            $ids_to_delete[] = $liebiaoNode->id;
            DB::table('liebiao_vocabulary')->where('liebiao_id', $liebiaoNode->id)->delete();
        }
        DB::table('liebiao_vocabulary')->where('liebiao_id', $root->id)->delete();

        DB::table('liebiaos')->whereIn('id', $ids_to_delete)->delete();
        DB::table('liebiaos')->where('user_id', $user_id)->where("lft", ">", $rootRgt)->decrement("rgt", $numChildren * 2 + 2);
        DB::table('liebiaos')->where('user_id', $user_id)->where("lft", ">", $rootRgt)->decrement("lft", $numChildren * 2 + 2);
        DB::table('liebiaos')->where('user_id', $user_id)->where("lft", "<", $rootLft)->where("rgt", ">", $rootRgt)->decrement("rgt", $numChildren * 2 + 2);
    }


    public static function getLiebiaoTree($user_id, $query_tree_params = [], $list_mode = false): QueryResult
    {
        $bounds = "";
        $bounds2 = "";
        $root = null;
        if(array_key_exists('nodeID', $query_tree_params)) {
            $root = Liebiao::where('id', $query_tree_params['nodeID'])->first();
            $bounds = "AND liebiaos.lft >= " . (int) $root->lft . " AND liebiaos.rgt <= " . (int) $root->rgt . "";
            $bounds2 = "AND alias.lft >= " . (int) $root->lft . " AND alias.rgt <= " . (int) $root->rgt . "";
        }

        $liebiao_query = DB::table('liebiaos')->where('user_id', $user_id)->select('liebiaos.title', 'liebiaos.title_searchable', 'liebiaos.do_quiz', 'liebiaos.parent_id')
            ->addSelect(DB::raw('liebiaos.id AS liebiao_id'))
            ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.id ORDER BY alias.lft SEPARATOR '>'))
                FROM (SELECT * FROM liebiaos WHERE user_id=" . (int) $user_id . " $bounds) AS alias
                LEFT JOIN liebiaos AS child
                ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                WHERE child.id = liebiao_id $bounds2
            )
            AS path"))
            ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.title ORDER BY alias.lft SEPARATOR '".StringHelpers::USER_INPUT_SEP_CHAR."'))
                FROM (SELECT * FROM liebiaos WHERE user_id=".(int)$user_id." $bounds) AS alias
                LEFT JOIN liebiaos AS child
                ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                WHERE child.id = liebiao_id $bounds2
            )
            AS full_path"));
        /* if($list_mode) {
            $liebiao_query->addSelect(DB::raw('false AS selected'))
                ->addSelect(DB::raw('false AS selected_buffer'))
                ->addSelect(DB::raw('false AS actionMenu'));
        } */
        if($root) {
            $liebiao_query->where('lft', '>=', $root->lft)->where('rgt', '<=', $root->rgt);
        }
        $liebiaos = $liebiao_query->orderBy('liebiaos.lft')->get();

        $liebiao_tree = [];
        foreach($liebiaos as $liebiao) {
            if ($list_mode) {
                $liebiao->selected = false;
                $liebiao->selected_buffer = false;
                $liebiao->actionMenu = false;
                $liebiao->descendents_selected = 0;
                $liebiao->descendents_selected_buffer = 0;
            }
            $liebiao->liebiao_id = intval($liebiao->liebiao_id);
            if ($liebiao->parent_id) $liebiao->parent_id = intval($liebiao->parent_id);
            $liebiao->do_quiz = (bool) $liebiao->do_quiz;
            $liebiao_path = explode('>', $liebiao->path);
            $liebiao->path = strval($liebiao->path);
            $liebiao->full_path = strval($liebiao->full_path);
            // 1>8>10>12
            if(sizeof($liebiao_path) > 1) { // is a child liebiao
                $liebiao_level = &$liebiao_tree;
                for($i = 0; $i < count($liebiao_path); $i++) {
                    $liebiao_node_id =  $liebiao_path[$i];
                    if($i == count($liebiao_path) - 1) {
                        $liebiao_level[$liebiao_node_id] = $liebiao;
                    } else {
                        if(!isset($liebiao_level[$liebiao_node_id])) {
                            $liebiaoObj = new \stdClass;
                            $liebiaoObj->children = [];
                            $liebiao_level[$liebiao_node_id] = $liebiaoObj;
                        }
                    }
                    $liebiao_level = &$liebiao_level[$liebiao_node_id]->children;
                }
            } else { // is a top liebiao
                $liebiao->children = [];
                $liebiao_tree[$liebiao->liebiao_id] = $liebiao;
            }
        }

        $liebiao_tree_data = [];
        foreach($liebiao_tree as $liebiao_node) {
            self::cleanLiebiaoTree($liebiao_node);
        }
        $liebiao_tree_data = array_values($liebiao_tree);

        return new QueryResult(
            (int) count($liebiaos),
            (int) count($liebiaos),
            (int) 0,
            $liebiao_tree_data
        );
    }

    public static function getLiebiaoBranch($user_id, $root_id): QueryResult {
        $root = Liebiao::where('id', $root_id)->first();
        $liebiaos = Liebiao::where('user_id', $user_id)->where('lft', '>', $root->lft)->where('rgt', '<', $root->rgt)->get()
            ->orderBy('lft');

        $liebiao_tree_data = [];
        foreach($liebiaos as $liebiao) {

        }

        return new QueryResult(
            (int) count($liebiaos),
            (int) count($liebiaos),
            (int) 0,
            $liebiao_tree_data
        );
    }

    public static function cleanLiebiaoTree(&$liebiaoNode)
    {
        if(empty($liebiaoNode->children)) {
            unset($liebiaoNode->children);
            return;
        } else {
            foreach($liebiaoNode->children as $children) {
                self::cleanLiebiaoTree($children);
            }
            $liebiaoNode->children = array_values($liebiaoNode->children);
        }
    }
}


/*
//view lists
SELECT
    liebiaos.*,
    (SELECT CONCAT(GROUP_CONCAT(alias.name ORDER BY alias.lft SEPARATOR ' > '))
        FROM liebiaos AS alias
        LEFT JOIN liebiaos AS child
        ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
        WHERE child.id = liebiaos.id
    )
    AS path
FROM liebiaos
ORDER BY liebiaos.lft;
*/

/*
//view vocabs with lists
SELECT vocabularies.id, heads.text_reduced, liebiaos.name FROM vocabularies JOIN heads ON vocabularies.id = heads.vocab_id
	JOIN liebiao_vocabulary ON liebiao_vocabulary.vocabulary_id = vocabularies.id
    JOIN liebiaos ON liebiaos.id = liebiao_vocabulary.liebiao_id WHERE heads.variant = false;
*/
