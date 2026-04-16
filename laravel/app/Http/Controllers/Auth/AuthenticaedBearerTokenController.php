<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Providers\RouteServiceProvider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use App\Models\User;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\JsonResponse;
use Carbon\Carbon;
use Illuminate\Validation\Rules\Password;
use App\Models\AuthLink;
use App\Models\Client;
use App\Models\GoogleIdentity;
use Google\Client as GoogleClient;
use Illuminate\Support\Facades\Http;

class AuthenticaedBearerTokenController extends Controller
{
    public function authResponse($validated, $api_token)
    {
        $user = (object) Auth::user();
        $lastSettingsUpdate = null;
        if(array_key_exists('lastSettingsUpdate', $validated)) {
            $lastSettingsUpdate = $validated['lastSettingsUpdate'];
        }

        $user_info = $user->getUserInforClient($lastSettingsUpdate);
        $user_info['api_token'] = $api_token;

        return response()->json($user_info, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function signinUser(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'credentials.email' => 'required|email',
            'credentials.password' => 'required|string|max:1000',
            'client_id' => 'numeric|required'
            // 'lastSettingsUpdate' => 'date',
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $user = User::where('email', $validated['credentials']['email'])->first();

        if (! $user || ! Hash::check($validated['credentials']['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        Auth::login($user);
        $api_token = $user->createToken($validated['client_id'])->plainTextToken;

        return $this->authResponse($validated, $api_token);
    }

    // https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
    public function authWithGoogle(Request $request) {
        $validator = Validator::make($request->all(), [
            'access_token' => 'required|string|max:5000',
            'token_expires' => 'required|numeric',
            'client_id' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $client = Client::where('client_id', $validated['client_id'])->first();
        if (empty($client)) {
            throw ValidationException::withMessages(['client_id' => 'Client id not found.']);
        }

        $user = null;
        /* https://github.com/googleapis/google-api-php-client */
        // https://github.com/googleapis/google-api-php-client/blob/main/docs/oauth-web.md#create-authorization-credentials
        // https://cloud.google.com/iam/docs/reference/sts/rest/v1/TopLevel/token#response-body
        // https://developers.google.com/oauthplayground
        $user_info = Http::withHeaders([
            'Authorization' => 'Bearer ' . $validated['access_token'],
        ])->get('https://www.googleapis.com/oauth2/v2/userinfo')->body();
        $user_info = json_decode($user_info);

        Log::info(print_r($user_info,true));
        if ($user_info) {
            // https://developers.google.com/identity/gsi/web/reference/js-reference#credential
            $google_identity = GoogleIdentity::where('google_id', $user_info->id)->where('email', $user_info->email)->first();
            if (empty($google_identity)) {
                $user = User::where('email', $user_info->email)->first(); // returning user
                if (empty($user)) {
                    // new user, need to create new user
                    $user = User::createNewUser([
                        'email' => $user_info->email,
                        'name' => $user_info->given_name ?? null,
                    ]);
                }

                // create new google identity
                $google_identity = GoogleIdentity::create([
                    'user_id' => $user->id,
                    'google_id' => strval($user_info->id),
                    'email' => $user_info->email,
                    'email_verified' => intval($user_info->verified_email),
                    'name' => $user_info->name ?? null,
                    'given_name' => $user_info->given_name ?? null,
                    'family_name' => $user_info->family_name ?? null,
                    'picture_url' => $user_info->picture ?? null,
                    'token_created_at' => Carbon::now()->timestamp,
                    'token_expires_at' => intval($validated['token_expires'])
                ]);
            } else {
                $user = $google_identity->user;
            }
        } else {
            throw ValidationException::withMessages(['credential' => 'Invalid Google credential token.']);
        }

        if (empty($user)) throw ValidationException::withMessages(['Authentication' => 'Failed to identify user.']);

        Auth::login($user);
        $api_token = $user->createToken($validated['client_id'])->plainTextToken;
        return $this->authResponse($validated, $api_token);
    }

    /**
     * Destroy an authenticated session.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function signout(Request $request)
    {
        $user = (object) Auth::user();
        $user->tokens()->delete();
        Auth::guard('web')->logout();

        return response()->json(['result' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    public function signinUserWithLink(Request $request) {
        $validator = Validator::make($request->all(), [
            'auth_link.link_id' => 'required|string|max:255',
            'auth_link.secret' => 'required|string|max:1000',
            'client_id' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $signin_link = AuthLink::where('link_id', $validated['auth_link']['link_id'])->where('client_id', $validated['client_id'])->first();
        if(empty($signin_link) ) throw ValidationException::withMessages(['link_id' => 'Could not find signin link with link_id and client_id.']);

        if ($signin_link->validateAuthLink($validated['auth_link']['secret'])) {
            $signin_link->useAuthLink();
            $user = User::where('email', $signin_link->email)->first();
            Auth::login($user);
            $api_token = $user->createToken($validated['client_id'])->plainTextToken;
            return $this->authResponse($validated, $api_token);
        }

        throw ValidationException::withMessages(['data' => 'Could not verify login link information. Signin failed.']);
    }

    public function signupUserWithLink(Request $request) {
        $validator = Validator::make($request->all(), [
            'auth_link.link_id' => 'required|string|max:255',
            'auth_link.secret' => 'required|string|max:1000',
            'client_id' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $signup_link = AuthLink::where('link_id', $validated['auth_link']['link_id'])->where('client_id', $validated['client_id'])->first();
        if(empty($signup_link) ) throw ValidationException::withMessages(['link_id' => 'Could not find signup link with link_id and client_id.']);

        $client = Client::where('client_id', $validated['client_id'])->first();
        if (empty($client)) {
            throw ValidationException::withMessages(['client_id' => 'Client id not found.']);
        }

        if ($signup_link->validateAuthLink($validated['auth_link']['secret'])) {
            $signup_link->useAuthLink();
            $user = User::where('email', $signup_link->email)->first();
            $user = User::create([
                'email' => $signup_link->email,
            ]);
            Auth::login($user);
            $client->user_id = $user->id;
            $client->save();
            $api_token = $user->createToken($validated['client_id'])->plainTextToken;
            return $this->authResponse($validated, $api_token);
        }

        throw ValidationException::withMessages(['data' => 'Could not verify signup link information. Signup failed.']);
    }

    public function resetPasswordWithLink(Request $request) {
        $validator = Validator::make($request->all(), [
            'auth_link.link_id' => 'required|string|max:255',
            'auth_link.secret' => 'required|string|max:1000',
            'new_password' => ['required', Password::defaults()],
            'client_id' => 'required|numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $password_reset_link = AuthLink::where('link_id', $validated['auth_link']['link_id'])->where('client_id', $validated['client_id'])->first();
        if(empty($password_reset_link) ) throw ValidationException::withMessages(['link_id' => 'Could not find password reset link with link_id and client_id.']);

        if ($password_reset_link->validateAuthLink($validated['auth_link']['secret'])) {
            $password_reset_link->useAuthLink();
            $user = User::where('email', $password_reset_link->email)->first();
            $user->password = Hash::make($validated['new_password']);
            $user->save();
            Auth::login($user);
            $api_token = $user->createToken($validated['client_id'])->plainTextToken;
            return $this->authResponse($validated, $api_token);
        }

        throw ValidationException::withMessages(['data' => 'Could not verify login link information. Login failed.']);
    }

    public function signupUser(Request $request) {
        $validator = Validator::make($request->all(), [
            'credentials.email' => 'required|email|unique:users,email',
            'credentials.password' => ['required', Password::defaults()],
            'client_id' => 'numeric'
        ]);
        $validator->validate();
        $validated = $validator->validated();

        $client = Client::where('client_id', $validated['client_id'])->first();
        if (empty($client)) {
            throw ValidationException::withMessages(['client_id' => 'Client id not found.']);
        }

        $user = User::create([
            'email' => $request['credentials']['email'],
            'password' => Hash::make($request['credentials']['password']),
        ]);

        Auth::login($user);
        $client->user_id = $user->id;
        $client->save();
        $api_token = $user->createToken($validated['client_id'])->plainTextToken;
        return $this->authResponse($validated, $api_token);
    }
}
