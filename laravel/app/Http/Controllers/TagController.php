<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use App\Models\Tag;
use App\Helpers\TagQueryParams;
use App\Helpers\QueryResult;
use Carbon\Carbon;

class TagController extends Controller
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
            'query_params.title' => 'string|size:500',
            'query_params.page' => 'required|numeric|min:0|max:10000',
            'query_params.page_size' => 'required|numeric|min:1|max:10000',
            'query_params.column' => 'required|string|in:'.implode(',',TAG::SORT_COLUMNS),
            'query_params.order' => 'required|in:asc,desc',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $query_input = [
            'page' => $validated['query_params']['page'],
            'page_size' => $validated['query_params']['page_size'],
            'column' => $validated['query_params']['column'],
            'order' => $validated['query_params']['order'],
        ];
        if(array_key_exists('title', $validated)) {
            $query_input['title'] = $validated['query_params']['title'];
        }

        $tag_query_params = new TagQueryParams($query_input);
        $tag_query_results = Tag::getTags($tag_query_params, $user);

        return response()->json([
            'total' => $tag_query_results->total,
            'taken' => $tag_query_results->taken,
            'page' => $tag_query_results->page,
            'tag_data' => $tag_query_results->data
        ], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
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
        $user = (object) Auth::user();
        $user->last_vocab_update = Carbon::now();
        $user->save();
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
