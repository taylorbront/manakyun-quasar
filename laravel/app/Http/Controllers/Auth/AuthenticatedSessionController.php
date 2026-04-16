<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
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
use App\Models\AuthLink;
use App\Models\Client;
use App\Models\Role;
use App\Models\GoogleIdentity;
use Google\Client as GoogleClient;
use Illuminate\Validation\Rules\Password;

class AuthenticatedSessionController extends Controller
{
    public function loginResponse($validated)
    {
        $user = (object) Auth::user();
        $lastSettingsUpdate = null;
        if(array_key_exists('lastSettingsUpdate', $validated)) {
            $lastSettingsUpdate = $validated['lastSettingsUpdate'];
        }

        $user_info = $user->getUserInforClient($lastSettingsUpdate);

        return response()->json($user_info, 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    /**
     * Handle an incoming authentication request.
     *
     * @param  \App\Http\Requests\Auth\LoginRequest  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function signinUser(LoginRequest $request)
    {
        /* $validator = Validator::make($request->all(), [
            'credentials.email' => 'required|email|max:255',
            'credentials.password' => 'required|string|max:24|min:6'
        ]);
        $validator->validate();
        $validated = $validator->validated(); */

        $request->authenticate();
        $request->session()->regenerate();
        //$user = (object) Auth::user();

        return $this->loginResponse([]);
    }

    /**
     * Destroy an authenticated session.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function signout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return response()->json(['result' => true], 200, [], JSON_UNESCAPED_UNICODE | JSON_NUMERIC_CHECK);
    }

    // https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
    public function authWithGoogle(Request $request) {
        $validator = Validator::make($request->all(), [
            'credential' => 'required|string|max:5000',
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
        $client = new GoogleClient(['client_id' => config('app.google_web_client_id')]);  // Specify the WEB_CLIENT_ID of the app that accesses the backend
        $google_token = $client->verifyIdToken($validated['credential']);
        if ($google_token) {
            // https://developers.google.com/identity/gsi/web/reference/js-reference#credential
            $google_identity = GoogleIdentity::where('google_id', $google_token['sub'])->where('email', $google_token['email'])->first();
            if (empty($google_identity)) {
                $user = User::where('email', $google_token['email'])->first(); // returning user
                if (empty($user)) {
                    // new user, need to create new user
                    $user = User::createNewUser([
                        'email' => $google_token['email'],
                        'name' => $google_token['given_name']  ?? null,
                    ]);
                }

                // create new google identity
                $google_identity = GoogleIdentity::create([
                    'user_id' => $user->id,
                    'google_id' => $google_token['sub'],
                    'email' => $google_token['email'],
                    'email_verified' => intval($google_token['email_verified']),
                    'name' => $google_token['name']  ?? null,
                    'given_name' => $google_token['given_name']  ?? null,
                    'family_name' => $google_token['family_name']  ?? null,
                    'picture_url' => $google_token['picture_url'] ?? null,
                    'token_created_at' => $google_token['iat'],
                    'token_expires_at' => $google_token['exp']
                ]);
            } else {
                $user = $google_identity->user;
            }
        } else {
            throw ValidationException::withMessages(['credential' => 'Invalid Google credential token.']);
        }

        if (empty($user)) throw ValidationException::withMessages(['Authentication' => 'Failed to identify user.']);

        Auth::login($user);
        $request->session()->regenerate();
        return $this->loginResponse($validated);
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
            $request->session()->regenerate();
            return $this->loginResponse($validated);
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
            $request->session()->regenerate();
            return $this->loginResponse($validated);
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
            $request->session()->regenerate();
            return $this->loginResponse($validated);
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
        $request->session()->regenerate();
        return $this->loginResponse($validated);
    }
}
