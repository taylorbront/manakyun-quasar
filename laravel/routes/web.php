<?php

// use App\Http\Controllers\UserController;
use App\Http\Controllers\DictionaryController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
// use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
// use Inertia\Inertia;
use App\Http\Controllers\Auth\AuthenticatedSessionController as AuthenticatedSessionController;
use App\Http\Controllers\Auth\AuthenticaedBearerTokenController as AuthenticaedBearerTokenController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

/*
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');
*/

// Route::get('start-web-session', [AuthenticatedSessionController::class, 'startWebSession']);
Route::prefix('users')->group(function () {
    Route::post('signin', [AuthenticatedSessionController::class, 'signinUser']);
    Route::post('signin-with-link', [AuthenticatedSessionController::class, 'signinUserWithLink']);
    Route::post('signup-with-link', [AuthenticatedSessionController::class, 'signupUserWithLink']);
    Route::post('reset-password', [AuthenticatedSessionController::class, 'resetPasswordWithLink']);
    Route::post('signup', [AuthenticatedSessionController::class, 'signupUser']);
    Route::post('google-auth', [AuthenticatedSessionController::class, 'authWithGoogle']);
});

Route::prefix('pub')->withoutMiddleware([
    \Illuminate\Routing\Middleware\SubstituteBindings::class,
    \Illuminate\View\Middleware\ShareErrorsFromSession::class,
    \Illuminate\Session\Middleware\StartSession::class,
    \Illuminate\Foundation\Http\Middleware\ValidateCsrfToken::class,
    \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
    \Illuminate\Cookie\Middleware\EncryptCookies::class,
    'auth.session'
    ])->group(function () {
        // web pages
        Route::get('signin-link', [UserController::class, 'showSigninLink']);
        Route::get('signup-link', [UserController::class, 'showSignupLink']);
        Route::get('password-reset-link', [UserController::class, 'showPasswordResetLink']);
        Route::get('auth-success', [UserController::class, 'showAuthSuccessPage']);

        // routes that fetch a bearer token (electron or cordova)
        Route::prefix('bearer')->group(function () {
            Route::prefix('users')->group(function () {
                Route::post('signin', [AuthenticaedBearerTokenController::class, 'signinUser']);
                Route::post('signin-with-link', [AuthenticaedBearerTokenController::class, 'signinUserWithLink']);
                Route::post('signup-with-link', [AuthenticaedBearerTokenController::class, 'signupUserWithLink']);
                Route::post('reset-password', [AuthenticaedBearerTokenController::class, 'resetPasswordWithLink']);
                Route::post('signup', [AuthenticaedBearerTokenController::class, 'signupUser']);
                Route::post('google-auth', [AuthenticaedBearerTokenController::class, 'authWithGoogle']);
            });
        });

        Route::prefix('users')->group(function () {
            Route::post('confirm-captcha', [UserController::class, 'confirmCaptch']);
            Route::post('email-inquiry', [UserController::class, 'emailInquiry']);
            Route::post('request-client-id', [UserController::class, 'requestClientId']);
            Route::post('request-auth-link', [UserController::class, 'requestAuthLink']);
            Route::post('get-auth-link-status', [UserController::class, 'getAuthLinkStatus']);
        });

        Route::prefix('kuromoji')->group(function () {
            Route::get('getkuromojidata/{filename}', [DictionaryController::class, 'getKuromojiData']);
            Route::post('furiganafy', [DictionaryController::class, 'furiganafy']);
        });

        Route::prefix('dict')->group(function () {
            Route::post('vocabsuggestions', [DictionaryController::class, 'vocabularySuggestions']);
        });
});





