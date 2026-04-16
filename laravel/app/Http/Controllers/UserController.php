<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;
use Carbon\Carbon;
use \Illuminate\Validation\ValidationException;
use App\Models\User;
use Illuminate\Support\Facades\View;
use App\Events\LoginLinkVisited;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;
use Illuminate\Contracts\Encryption\DecryptException;
use App\Models\AuthLink;

class UserController extends Controller
{
    public function refreshSession(Request $request) {
        $user = (object) Auth::user();
        if(empty($user)) {
            return response('No user found', 400);
        }

        /* $validator = Validator::make($request->all(), [
            'lastSettingsUpdate' => 'date',
            'last_vocab_sync_date' => 'date',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $lastSettingsUpdate = null;
        if(array_key_exists('lastSettingsUpdate', $validated)) {
            $lastSettingsUpdate = $validated['lastSettingsUpdate'];
        }

        $userInfo = $user->getUserInforClient($lastSettingsUpdate);

        $userInfo['sync_status'] = [];
        if(array_key_exists('last_vocab_sync_date', $validated)) {
            $last_vocab_sync_date = new Carbon($validated['last_vocab_sync_date']);
            $last_vocab_update = new Carbon($user->last_vocab_touch);
            if($last_vocab_update->greaterThan($last_vocab_sync_date)) {
                $userInfo['sync_status']['vocabulary'] = 'unsynced';
                Log::info('last_vocab_update:');
                Log::info($last_vocab_update);
                Log::info('last_vocab_sync_date:');
                Log::info($last_vocab_sync_date);
            } else {
                $userInfo['sync_status']['vocabulary'] = 'synced';
            }
            Log::info('UserController::refreshSession() -- sync_status: '. print_r($userInfo['sync_status'],true));
        }

        if(array_key_exists('sync_status', $userInfo) && empty($userInfo['sync_status'])) unset($userInfo['sync_status']); */

        $sessionInfo = [
            'userInfo' => $user->getUserInforClient()
        ];

        return response()->json($sessionInfo, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function emailInquiry(Request $request) {
        $validator = Validator::make($request->all(), [
            'email' => 'email',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $user_result = DB::table('users')->where('email', $validated['email'])->first();
        $has_password = empty($user_result) ? false : !empty($user_result->password);

        return response()->json(['user_exists' => !empty($user_result), 'with_password' => (bool) $has_password], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function requestAuthLink(Request $request) {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'client_id' => 'required|numeric',
            'auth_type' => 'required|in:signup,signin,reset_password',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $user = User::where('email', $validated['email'])->first();
        if ($validated['auth_type'] == 'signup' && !empty($user)) {
            throw ValidationException::withMessages(['user' => 'User already exists']);
        }

        $token = bin2hex(random_bytes(32));
        $secret = bin2hex(random_bytes(32));
        $link_id = bin2hex(random_bytes(32));
        $now = Carbon::now()->timestamp;
        $expires = (new Carbon($now))->addSeconds(config('user.auth_link_validity_period', 60 * 100))->timestamp;

        $auth_link = AuthLink::create([
            'auth_type' => $validated['auth_type'],
            'email' => $validated['email'],
            'link_id' => $link_id,
            'link_token' => $token,
            'secret' => Hash::make($secret),
            'client_id' => $validated['client_id'],
            'created_at' => $now,
            'expires' => $expires
        ]);

        $return_data = [
            'link_id' => $link_id,
            'secret' => Crypt::encryptString($secret),
            'created_at' => $now,
            'expires' => $expires
        ];

        if(config('app.debug', false)) {
            $return_data['link_token'] = $token;
        }

        return response()->json($return_data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function requestClientId(Request $request) {
        $validator = Validator::make($request->all(), [
            'platformFingerprint' => 'required|max:1000|min:2',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $clientId = User::generateClientId($validated['platformFingerprint']);

        return response()->json(['client_id' => $clientId], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function showSigninLink(Request $request) {
        $link_token = $request->query('token');

        $auth_link = AuthLink::where('link_token', $link_token)->first();
        $valid = !empty($auth_link);
        $expired = null;
        $used = null;
        if ($valid) {
            $expired = $auth_link->isAuthLinkExpired();
            if(!$expired) {
                $auth_link->visitAuthLink();
            }
            $used = $auth_link->used;
        }
        Log::info('used!');
        Log::info($used ? 'true' : 'false');

        return View::make('signin-link', [
            'used' => $used,
            'valid' => $valid,
            'expired' => $expired
        ]);
    }

    public function showSignupLink(Request $request) {
        $link_token = $request->query('token');

        $auth_link = AuthLink::where('link_token', $link_token)->first();
        $valid = !empty($auth_link);
        $expired = null;
        $used = null;
        if ($valid) {
            $expired = $auth_link->isAuthLinkExpired();
            if(!$expired) {
                $auth_link->visitAuthLink();
            }
            $used = $auth_link->used;
        }

        return View::make('signup-link', [
            'used' => $used,
            'valid' => $valid,
            'expired' => $expired
        ]);
    }

    public function showPasswordResetLink(Request $request) {
        $link_token = $request->query('token');

        $auth_link = AuthLink::where('link_token', $link_token)->first();
        $valid = !empty($auth_link);
        $expired = null;
        $used = null;
        if ($valid) {
            $expired = $auth_link->isAuthLinkExpired();
            if(!$expired) {
                $auth_link->visitAuthLink();
            }
            $used = $auth_link->used;
        }

        return View::make('password-reset-link', [
            'used' => $used,
            'valid' => $valid,
            'expired' => $expired
        ]);
    }

    public function getAuthLinkStatus(Request $request) {
        $validator = Validator::make($request->all(), [
            'link_id' => 'required|string|max:255',
            'client_id' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $auth_link = AuthLink::where('link_id', $validated['link_id'])->where('client_id', $validated['client_id'])->first();
        if(empty($auth_link)) throw ValidationException::withMessages(['data' => 'An auth link with the given link_id and client_id does not exist']);
        $data = [
            'visited' => $auth_link->visited
        ];
        return response()->json($data, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function showAuthSuccessPage() {
        return View::make('auth-success');
    }

/*     public function confirmCaptch(Request $request) {

        $validator = Validator::make($request->all(), [
            'client_id' => 'required|numeric',
            'captcha_token' => 'required|string|max:1000'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $captcha_response = Http::post(config('app.grecaptcha_url'), [
            'secret' => '',
            'response' => $validated['captcha_token']
        ]);

        return response()->json([], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    } */
}
