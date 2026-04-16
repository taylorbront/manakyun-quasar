<?php

// use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
// use Illuminate\Support\Facades\Auth;
// use Illuminate\Support\Facades\Log;
use App\Http\Controllers\VocabularyController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\OfflineController;
use App\Http\Controllers\LiebiaoController;
use App\Http\Controllers\TagController;
use App\Http\Controllers\PostagController;
use App\Http\Controllers\DictionaryController;
use App\Http\Controllers\Auth\AuthenticatedSessionController as AuthenticatedSessionController;
use App\Http\Controllers\Auth\AuthenticaedBearerTokenController as AuthenticaedBearerTokenController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware(['auth:sanctum'])->group(function () {

    Route::prefix('user')->group(function () {
        Route::post('signout', [AuthenticatedSessionController::class, 'signout']);
        Route::post('session-info', [UserController::class, 'refreshSession']);

        Route::prefix('bearer')->group(function () {
            Route::post('signout', [AuthenticaedBearerTokenController::class, 'signout']);
        });
    });

    Route::prefix('vocabulary')->group(function () {
        // Route::post('store', [VocabularyController::class, 'store']);
        // Route::post('index', [VocabularyController::class, 'index']);
        Route::post('check-sync-status', [VocabularyController::class, 'checkSyncStatus']);
        Route::post('get-downstream', [VocabularyController::class, 'getDownstream']);
        Route::post('get-downstream-deletes', [VocabularyController::class, 'getDownstreamDeletes']);
        Route::post('push-upstream', [VocabularyController::class, 'pushUpstream']);
        Route::post('push-upstream-deletes', [VocabularyController::class, 'pushUpstreamDeletes']);
        Route::post('get-max-lieibao-depth', [VocabularyController::class, 'getMaxLiebiaoDepth']);
        //Route::post('sync', [VocabularyController::class, 'downloadExportFile']);
        //Route::get('getaudio/{id}', [VocabularyController::class, 'getAudio']);
        //Route::post('getaudios', [VocabularyController::class, 'getAudios']);
    });

    Route::prefix('liebiaos')->group(function () {
        Route::post('index', [LiebiaoController::class, 'index']);
    });

    Route::prefix('tags')->group(function () {
        Route::post('index', [TagController::class, 'index']);
    });

    Route::prefix('postags')->group(function () {
        Route::post('index', [PostagController::class, 'index']);
    });

    Route::prefix('settings')->group(function () {
        Route::post('update', [SettingsController::class, 'update']);
        Route::post('index', [SettingsController::class, 'index']);
    });

    Route::prefix('offline')->group(function () {
        Route::post('dictionary-data', [OfflineController::class, 'getDictionaryData']);
        Route::post('dictionary-version', [OfflineController::class, 'getLatesetDictionaryVersion']);
        Route::post('dictionary-record-counts', [OfflineController::class, 'dictionaryRecordCounts']);
    });
});
