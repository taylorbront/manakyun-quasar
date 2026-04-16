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
use Illuminate\Support\Arr;


class VocabularyController extends Controller
{
    const SYNCTYPE_VOCABULARY = 'vocabularies';
    const SYNCTYPE_LIEBIAOS = 'liebiaos';
    const SYNCTYPE_TAGS = 'tags';

    public function pushUpstream(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'items' => 'array|max:5000',
            'type' => 'required|in:'.join(',',[self::SYNCTYPE_VOCABULARY, self::SYNCTYPE_LIEBIAOS, self::SYNCTYPE_TAGS]),
            'client_id' => 'required|numeric',
            'upload_time' => 'required|numeric',
            'items.*.local_id' => 'required|numeric',
            'items.*.global_id' => 'required|numeric',
            'items.*.parent_local_id' => 'required|numeric',
            'items.*.parent_global_id' => 'required|numeric',
            'items.*.touched' => 'required|numeric',
            'items.*.item' => 'required|string|max:50000',
            'items.*.depth' => 'required_if:type,'.self::SYNCTYPE_LIEBIAOS.'|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $sync_result = [];
        switch($validated['type']) {
            case self::SYNCTYPE_VOCABULARY:
                $sync_result = $this->pushUpstreamVocabulary($validated['items'], $validated['client_id'], $validated['upload_time']);
                break;
            case self::SYNCTYPE_LIEBIAOS:
                $sync_result = $this->pushUpstreamLiebiaos($validated['items'], $validated['client_id'], $validated['upload_time']);
                break;
            case self::SYNCTYPE_TAGS:
                $sync_result = $this->pushUpstreamTags($validated['items'], $validated['client_id'], $validated['upload_time']);
                break;
        }

        return response()->json($sync_result, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    private function pushUpstreamVocabulary(array $syncItems) {
        $sync_result = [];
        return $sync_result;
    }

    private function pushUpstreamLiebiaos(array $syncItems, $client_id, $upload_time) {
        $user = (object) Auth::user();
        $sync_result = [
            'items' => []
        ];

        foreach($syncItems as $client_liebiao) {
            $parentGlobalID = 0;
            if ($client_liebiao['depth'] > 0) {
                if ($client_liebiao['parent_global_id'] > 0) {
                    $parentGlobalID = $client_liebiao['parent_global_id'];
                } else if($client_liebiao['parent_local_id'] > 0) {
                    $parentLiebiao = DB::table('liebiaos')->where('user_id', '=', $user->id)->where('client_id', '=', $client_id)
                        ->where('local_id', '=', $client_liebiao['parent_local_id'])->first();
                    if (empty($parentLiebiao)) {
                        Log::error('parent liebiao with parent_local_id "'.$client_liebiao['parent_local_id'].'" not found');
                        abort('could not find parent liebiao');
                    }
                    $parentGlobalID = $parentLiebiao->global_id;
                } else {
                    Log::error('liebiao depth > 0, but no parent specified');
                    abort('could not find parent liebiao');
                }
            }

            if ($client_liebiao['global_id'] <= 0) {
                $existingLiebiao = DB::table('liebiaos')->where('user_id', '=', $user->id)->where('client_id', '=', $client_id)->where('local_id', '=', $client_liebiao['local_id'])->first();
                if ($existingLiebiao) {
                    DB::table('liebiaos')->where('user_id', $user->id)->where('client_id', '=', $client_id)->where('local_id', '=', $client_liebiao['local_id'])
                        ->update([
                            'upload_time' =>  $upload_time,
                            'touched' => $client_liebiao['touched'],
                            'item' => $client_liebiao['item']
                        ]);
                    $sync_result['items'][] = ['global_id' => $existingLiebiao->global_id, 'local_id' => $existingLiebiao->local_id, 'parent_global_id' => $parentGlobalID, 'touched' => $client_liebiao['touched']];
                } else {
                    $new_global_id = DB::table('liebiaos')->insertGetId([
                        'item' => $client_liebiao['item'],
                        'user_id' => $user->id,
                        'local_id' => $client_liebiao['local_id'],
                        'client_id' => $client_id,
                        'upload_time' =>  $upload_time,
                        'touched' => $client_liebiao['touched'],
                        'depth' => $client_liebiao['depth'],
                        ], 'global_id');
                    $insertedLiebiao = DB::table('liebiaos')->where('user_id', '=', $user->id)->where('global_id', '=', $new_global_id)->first();
                    $insertedLiebiao_value = json_decode($insertedLiebiao->item);
                    $insertedLiebiao_value->global_id = $new_global_id;
                    $insertedLiebiao_value->parent_global_id = $parentGlobalID;
                    $insertedLiebiao_value_as_string = json_encode($insertedLiebiao_value);
                    DB::table('liebiaos')->where('user_id', '=', $user->id)->where('global_id', '=', $new_global_id)->update(['item' => $insertedLiebiao_value_as_string]);
                    $sync_result['items'][] = ['global_id' => $new_global_id, 'local_id' => $client_liebiao['local_id'], 'parent_global_id' => $parentGlobalID, 'touched' => $client_liebiao['touched']];
                }
            } else {
                $server_liebiao = DB::table('liebiaos')->where('user_id', '=', $user->id)->where('global_id', '=', $client_liebiao['global_id'])->first();
                if (empty($server_liebiao)) return abort(500, 'Liebiao with global_id '.$client_liebiao['global_id'].' does not exist');
                if ($client_liebiao['touched'] > $server_liebiao->touched) {
                    DB::table('liebiaos')->where('user_id', '=', $user->id)->where('global_id', '=', $client_liebiao['global_id'])
                    ->update([
                        'upload_time' =>  $upload_time,
                        'item' => $client_liebiao['item'],
                        'touched' => $client_liebiao['touched']
                    ]);
                    $sync_result['items'][] = ['global_id' => $client_liebiao['global_id'], 'local_id' => $client_liebiao['local_id'], 'touched' => $client_liebiao['touched'], 'parent_global_id' => $client_liebiao['parent_global_id']];
                } else {
                    $sync_result['items'][] = ['global_id' => $client_liebiao['global_id'], 'local_id' => $client_liebiao['local_id'], 'touched' => $client_liebiao['touched'], 'parent_global_id' => $client_liebiao['parent_global_id']];
                }
            }
        }

        return $sync_result;
    }

    private function pushUpstreamTags(array $syncItems) {
        $sync_result = [];
        return $sync_result;
    }

    public function pushUpstreamDeletes(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'items' => 'array|max:5000',
            'type' => 'required|in:'.join(',',[self::SYNCTYPE_VOCABULARY, self::SYNCTYPE_LIEBIAOS, self::SYNCTYPE_TAGS]),
            'client_id' => 'required|numeric',
            'upload_time' => 'required|numeric',
            'items.*.global_id' => 'required|numeric',
            'items.*.local_id' => 'required|numeric',
            'items.*.deleted_at' => 'required|numeric',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $deleted_results = [];
        $global_ids_to_delete = Arr::pluck($validated['items'], 'global_id');
        $delete_records = [];
        foreach($validated['items'] as $item) {
            $delete_records[] = [
                'global_id' => $item['global_id'],
                'local_id' => $item['local_id'],
                'client_id' => $validated['client_id'],
                'upload_time' =>  $validated['upload_time'],
                'deleted_at' => $item['deleted_at'],
                'user_id' => $user->id
            ];
            $deleted_results[] = [
                'global_id' => $item['global_id'],
                'local_id' => $item['local_id'],
                'deleted_at' => $item['deleted_at']
            ];
        }

        switch($validated['type']) {
            case self::SYNCTYPE_VOCABULARY:
                DB::table('deleted_vocabularies')->insert($delete_records);
                DB::table('vocabularies')->where('user_id', '=', $user->id)->whereIn('global_id', $global_ids_to_delete)->delete();
                break;
            case self::SYNCTYPE_LIEBIAOS:
                DB::table('deleted_liebiaos')->insert($delete_records);
                DB::table('liebiaos')->where('user_id',  '=', $user->id)->whereIn('global_id', $global_ids_to_delete)->delete();
                break;
            case self::SYNCTYPE_TAGS:
                DB::table('deleted_tags')->insert($delete_records);
                DB::table('tags')->where('user_id',  '=', $user->id)->whereIn('global_id', $global_ids_to_delete)->delete();
                break;
        }

        $response = [
            'items' => $deleted_results
        ];

        return response()->json($response, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function checkSyncStatus(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'sync_from' => 'required|numeric',
            'sync_to' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $deleted_vocab = DB::table('deleted_vocabularies')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($deleted_vocab) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        $deleted_liebiao = DB::table('deleted_liebiaos')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($deleted_liebiao) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        $deleted_tag = DB::table('deleted_tags')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($deleted_tag) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        $unsynced_vocab = DB::table('vocabularies')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($unsynced_vocab) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        $unsynced_liebiao = DB::table('liebiaos')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($unsynced_liebiao) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        $unsynced_tag = DB::table('tags')->where('user_id', '=', $user->id)
            ->where('upload_time', '>',$validated['sync_from'])
            ->where('upload_time', '<=',$validated['sync_to'])
            ->first();
        if ($unsynced_tag) {
            return response()->json(['has_unsynced' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
        }

        return response()->json(['has_unsynced' => false], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function getMaxLiebiaoDepth(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|numeric',
            'sync_from' => 'required|numeric',
            'sync_to' => 'required|numeric',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $depth = DB::table('liebiaos')->where('user_id', '=', $user->id)
                ->where('upload_time', '>',$validated['sync_from'])
                ->where('upload_time', '<=',$validated['sync_to'])
                ->max('depth');

        return response()->json([
            'depth' => empty($depth) ? 0 : intval($depth)

        ], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function getDownstream(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|numeric',
            'last_global_id' => 'required|numeric',
            'sync_from' => 'required|numeric',
            'sync_to' => 'required|numeric',
            'page_size' => 'required|numeric',
            'type' => 'required|in:'.join(',',[self::SYNCTYPE_VOCABULARY, self::SYNCTYPE_LIEBIAOS, self::SYNCTYPE_TAGS]),
            'depth' => 'required_if:type,'.self::SYNCTYPE_LIEBIAOS.'|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $results = [];
        switch($validated['type']) {
            case self::SYNCTYPE_VOCABULARY:
                $results = DB::table('vocabularies')->where('user_id', '=', $user->id)
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
            case self::SYNCTYPE_LIEBIAOS:
                $results = DB::table('liebiaos')->where('user_id', '=', $user->id)
                    ->where('depth', '=',$validated['depth'])
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
            case self::SYNCTYPE_TAGS:
                $results = DB::table('tags')->where('user_id', '=', $user->id)
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
        }

        $last_global_id = 0;
        if(count($results) > 0) {
            foreach($results as $result)
            if ($result->global_id > $last_global_id) $last_global_id = $result->global_id;
        }

        return response()->json([
            'last_global_id' => $last_global_id,
            'type' => $validated['type'],
            'items' => $results

        ], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function getDownstreamDeletes(Request $request) {
        $user = (object) Auth::user();
        $validator = Validator::make($request->all(), [
            'client_id' => 'required|numeric',
            'last_global_id' => 'required|numeric',
            'sync_from' => 'required|numeric',
            'sync_to' => 'required|numeric',
            'page_size' => 'required|numeric',
            'type' => 'required|in:'.join(',',[self::SYNCTYPE_VOCABULARY, self::SYNCTYPE_LIEBIAOS, self::SYNCTYPE_TAGS]),
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $results = [];
        switch($validated['type']) {
            case self::SYNCTYPE_VOCABULARY:
                $results = DB::table('deleted_vocabularies')->where('user_id', '=', $user->id)
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
            case self::SYNCTYPE_LIEBIAOS:
                $results = DB::table('deleted_liebiaos')->where('user_id', '=', $user->id)
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
            case self::SYNCTYPE_TAGS:
                $results = DB::table('deleted_tags')->where('user_id', '=', $user->id)
                    ->where('global_id', '>',$validated['last_global_id'])
                    ->where('upload_time', '>',$validated['sync_from'])
                    ->where('upload_time', '<=',$validated['sync_to'])
                    ->orderBy('global_id')->limit($validated['page_size'])->get();
                break;
        }

        $last_global_id = 0;
        if(count($results) > 0) {
            foreach($results as $result)
            if ($result->global_id > $last_global_id) $last_global_id = $result->global_id;
        }

        return response()->json([
            'last_global_id' => $last_global_id,
            'type' => $validated['type'],
            'items' => $results

        ], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }
}
