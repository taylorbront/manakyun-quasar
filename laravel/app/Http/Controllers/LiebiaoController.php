<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use App\Models\Liebiao;
use App\Helpers\LiebiaoQueryParams;
use Carbon\Carbon;
use App\Helpers\StringHelpers;

class LiebiaoController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $user = Auth::user();

        $validator = Validator::make($request->all(), [
            'query_params' => 'prohibits:query_tree',
            'query_tree' => 'prohibits:query_params',
            'query_params.title' => 'string|max:500',
            'query_params.page' => 'numeric|min:0|max:10000',
            'query_params.page_size' => 'numeric|min:1|max:10000',
            'query_params.column' => 'string|in:'.implode(',',Liebiao::SORT_COLUMNS),
            'query_params.order' => 'in:asc,desc',
            'query_tree.type' => 'in:all,branch',
            'query_tree.nodeID' => 'required_if:query_tree.type,branch|numeric',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        /* export type LiebiaoRequestResult = {
            query?: ItemizedPageResult
            liebiao_data?: Array<Liebiao>
            liebiao_tree?: Array<DataTree<LiebiaoListed>>
            stored?: Array<LiebiaoIndexed>
        } */

        $liebiao_data = [];
        // CRUD requests first
        if(array_key_exists('new_liebiao_data', $request->all())) {
            $liebiao_data['stored'] = $this->store($request);
        }

        if(array_key_exists('edit_liebiao_data', $request->all())) {
            $liebiao_data['stored'] = $this->update($request);
        }

        if(array_key_exists('delete_liebiaos', $request->all())) {
            $liebiao_data['deleted'] = $this->delete($request);
        }

        if(array_key_exists('query_params', $validated)) {
            $query_input = [
                'page' => $validated['query_params']['page'],
                'page_size' => $validated['query_params']['page_size'],
                'column' => $validated['query_params']['column'],
                'order' => $validated['query_params']['order'],
            ];

            if(array_key_exists('title', $validated['query_params'])) {
                $query_input['title'] = $validated['query_params']['title'];
            }

            $liebiao_query_params = new LiebiaoQueryParams($query_input);
            $liebiao_query_results = Liebiao::getLiebiaos($liebiao_query_params, $user);
            $liebiao_data['liebiao_data'] = $liebiao_query_results->data;
            $liebiao_data['query'] = [
                'total' => $liebiao_query_results->total,
                'taken' => $liebiao_query_results->taken,
                'page' => $liebiao_query_results->page
            ];

        } else if(array_key_exists('query_tree', $validated)) {
            $liebiao_query_results = Liebiao::getLiebiaoTree($user->id, $validated['query_tree'] ?? null, true);
            $liebiao_data['liebiao_tree'] = $liebiao_query_results->data;
            $liebiao_data['query'] = [
                'total' => $liebiao_query_results->total,
                'taken' => $liebiao_query_results->taken,
                'page' => $liebiao_query_results->page
            ];
        }

        return response()->json($liebiao_data, 200, [], JSON_UNESCAPED_UNICODE);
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
        $validator = Validator::make($request->all(), [
            'new_liebiao_data' => 'array|max:1000',
            'new_liebiao_data.*.title' => 'required|string|max:500',
            'new_liebiao_data.*.description' => 'string|max:1000',
            'new_liebiao_data.*.do_quiz' => 'bool',
            'new_liebiao_data.*.parent_id' => 'numeric',
        ]);
        $validator->validate();
        $validated = $validator->validated();
        $user = (object) Auth::user();

        $stored_liebiaos = [];
        foreach($validated['new_liebiao_data'] as $validated_liebiao) {
            $liebiao_id = Liebiao::makeLiebiao($user, $validated_liebiao);
            $liebiao = DB::table('liebiaos')->where('id', $liebiao_id)->select('title', 'title_searchable', 'description', 'created_at_ts', 'do_quiz', 'parent_id')
                ->addSelect(DB::raw('id AS liebiao_id'))
                ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.id ORDER BY alias.lft SEPARATOR '>'))
                        FROM (SELECT * FROM liebiaos WHERE user_id=" . (int) $user->id . ") AS alias
                        LEFT JOIN liebiaos AS child
                        ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                        WHERE child.id = liebiao_id
                    )
                    AS path"))
                ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.title ORDER BY alias.lft SEPARATOR '".StringHelpers::USER_INPUT_SEP_CHAR."'))
                        FROM (SELECT * FROM liebiaos WHERE user_id=".(int) $user->id.") AS alias
                        LEFT JOIN liebiaos AS child
                        ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                        WHERE child.id = liebiao_id
                    )
                    AS full_path"))
                ->first();
            $liebiao->liebiao_id = intval($liebiao->liebiao_id);
            if ($liebiao->parent_id) $liebiao->parent_id = intval($liebiao->parent_id);
            $stored_liebiaos[] = $liebiao;
        }

        $user->last_vocab_update_ts_server = (Carbon::now())->timestamp;
        $user->save();

        return $stored_liebiaos;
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
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'edit_liebiao_data' => 'array|max:1000',
            'edit_liebiao_data.*.liebiao_id' => 'required|numeric',
            'edit_liebiao_data.*.title' => 'required|string|max:500',
            'edit_liebiao_data.*.do_quiz' => 'required|bool',
            'edit_liebiao_data.*.description' => 'string|max:1000'
        ]);
        $validator->validate();
        $validated = $validator->validated();
        $user = (object) Auth::user();

        $stored_liebiaos = [];
        foreach($validated['edit_liebiao_data'] as $validated_liebiao) {
            $liebiao = Liebiao::where('id', $validated_liebiao['liebiao_id'])->first();
            $liebiao->title = $validated_liebiao['title'];
            $liebiao->title_searchable = StringHelpers::makeSearchableText($validated_liebiao['title']);
            $liebiao->description = $validated_liebiao['description'] ?? '';
            $liebiao->do_quiz = $validated_liebiao['do_quiz'];
            $liebiao->do_quiz = $validated_liebiao['do_quiz'];
            $liebiao->modified_ts_server = (Carbon::now())->timestamp;
            $liebiao->save();
            $liebiao_saved = DB::table('liebiaos')->where('id', $liebiao->id)
                ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.id ORDER BY alias.lft SEPARATOR '>'))
                        FROM (SELECT * FROM liebiaos WHERE user_id=" . (int) $user->id . ") AS alias
                        LEFT JOIN liebiaos AS child
                        ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                        WHERE child.id = liebiao_id
                    )
                    AS path"))
                ->addSelect(DB::raw("(SELECT CONCAT(GROUP_CONCAT(alias.title ORDER BY alias.lft SEPARATOR '".StringHelpers::USER_INPUT_SEP_CHAR."'))
                        FROM (SELECT * FROM liebiaos WHERE user_id=".(int) $user->id.") AS alias
                        LEFT JOIN liebiaos AS child
                        ON (alias.lft <= child.lft AND alias.rgt >= child.rgt)
                        WHERE child.id = liebiao_id
                    )
                    AS full_path"))
                ->first();
            $liebiao_data = [
                'liebiao_id' => intval($liebiao->id),
                'title' => $liebiao->title,
                'title_searchable' => $liebiao->title_searchable,
                'description' => $liebiao->description,
                'do_quiz' => $liebiao->do_quiz,
                'created_at_ts' => $liebiao->created_at_ts,
                'path' => $liebiao_saved->path,
                'full_path' => $liebiao_saved->full_path
            ];
            if($liebiao->parent_id) $liebiao_data['parent_id'] = intval($liebiao->parent_id);
            $stored_liebiaos[] = $liebiao_data;
        }

        $user->last_vocab_update_ts_server = (Carbon::now())->timestamp;
        $user->save();

        return $stored_liebiaos;
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function delete(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'delete_liebiaos' => 'array|max:1000',
            'delete_liebiaos.*' => 'numeric',
        ]);
        $validator->validate();
        $validated = $validator->validated();
        $user = (object) Auth::user();

        $deleted_liebiaos = [];
        foreach($validated['delete_liebiaos'] as $liebiao_id) {
            $liebiao = Liebiao::where('id', $liebiao_id)->first();
            Liebiao::deleteBranch($user->id, $liebiao_id);
            $deleted_liebiaos[] = intval($liebiao_id);
        }

        $user->last_vocab_update_ts_server = (Carbon::now())->timestamp;
        $user->save();

        return $deleted_liebiaos;
    }
}
