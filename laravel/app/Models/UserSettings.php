<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class UserSettings extends Model
{
    use HasFactory;

    protected $fillable = [
        'darkMode', 'jpFontSize', 'jpFontFamily', 'rubyMode', 'user_id', 'sync'
    ];


    static function getAlteredSettings($user, $lastSettingsUpdate) {
        //$user = Auth::user();

        $settings_query = DB::table('user_settings')->where('user_id', $user->id);
        if(!empty($lastSettingsUpdate)) {
            //Log::info('checking data');
            $lastSettingsUpdate = (new Carbon($lastSettingsUpdate))->toDateTimeString();
            //Log::info($lastSettingsUpdate);
            $settings_query->whereRaw("lastSettingsUpdate > '$lastSettingsUpdate'");
        }
        $settings = $settings_query->first();

        //no settings have been updated yet
        if(!isset($settings->lastSettingsUpdate)) {
            return null;
        }

        //Log::info((array)$settings);

        $altered_settings = new \stdClass();
        if(!$settings->syncMode) { //syncMode disabled
            $altered_settings->syncMode = $settings->syncMode;
        } else {
            if(isset($settings->darkMode)) $altered_settings->darkMode = $settings->darkMode;
            if(isset($settings->jpFontSize)) $altered_settings->jpFontSize = $settings->jpFontSize;
            if(isset($settings->jpFontFamily)) $altered_settings->jpFontFamily = $settings->jpFontFamily;
            if(isset($settings->rubyMode)) $altered_settings->rubyMode = $settings->rubyMode;
            if(isset($settings->syncMode)) $altered_settings->syncMode = $settings->syncMode;
        }


        if(isset($settings->lastSettingsUpdate)) $altered_settings->lastSettingsUpdate = (new Carbon($settings->lastSettingsUpdate))->toISOString();

        //return null if no properties are set
        return empty((array)$altered_settings)? null : $altered_settings;
    }

}
