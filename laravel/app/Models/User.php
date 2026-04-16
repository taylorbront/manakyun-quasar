<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Hash;
use App\Models\UserSettings;
use App\Helpers\StringHelpers;
use Illuminate\Contracts\Container\BindingResolutionException;
use Psr\Container\NotFoundExceptionInterface;
use Psr\Container\ContainerExceptionInterface;
use Laravel\Sanctum\HasApiTokens;
use Carbon\Carbon;
use Exception;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    const JOB_STATUS_PENDING = 'pending';
    const JOB_STATUS_RUNNING = 'running';
    const JOB_STATUS_FINISHED = 'finished';
    const JOB_STATUS_ERROR = 'error';
    const JOB_STATUS_NONE = 'none';

    const EXPORT_FILE_VOCABULARY = 'vocabulary';
    const EXPORT_FILE_LIEBIAOS = 'lists';
    const EXPORT_FILE_TAGS = 'tags';

    protected $table = 'users';

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name', 'email', 'password', 'data_dir', 'last_vocab_touch'
    ];

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password', 'remember_token',
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    function getUserInforClient($lastSettingsUpdate = null) {

        $user_subscriptions = [];
        $subscriptions = $this->subscriptions;
        foreach($subscriptions as $subscription) {
            if($subscription->active && empty($subscription->termination_date)) {
                $user_subscriptions[] = strtolower($subscription->package);
            }
        }

        $user_roles = [];
        $roles = $this->roles;
        foreach($roles as $role) {
            $user_roles[] = strtolower($role->name);
        }

        $user_info = [
            'username' => substr($this->email, 0, strrpos($this->email, '@')),
            'joined' => $this->created_at,
            'roles' => $user_roles,
            'subscription_packages' => $user_subscriptions
        ];

/*         $user_settings= UserSettings::getAlteredSettings($this, $lastSettingsUpdate);
        if($user_settings !== null) {
            $user_info['userSettings'] = $user_settings;
        } */

        return $user_info;
    }

    public function roles()
    {
        return $this->belongsToMany(Role::class);
    }

    public function subscriptions()
    {
        return $this->hasMany(Subscription::class);
    }

    public function googleIdentity()
    {
        return $this->hasOne(GoogleIdentity::class);
    }

    /**
     * Get the path of this user's audio file directory
     *
     * @param bool $relative If true, path is given relative to 'storage/app'
     * @return string
     */
    public function getAudioFileDirectory($relative = true): string
    {
        if($relative) {
            return StringHelpers::makePath([config('user.user_storage_path'), $this->data_dir, 'audio']);
        }
        else {
            return StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('user.user_storage_path'), $this->data_dir, 'audio'])));
        }
    }

    /**
     * Get the path of this user's data export directory
     *
     * @param bool $relative If true, path is given relative to 'storage/app'
     * @return string
     */
    public function getExportDirectory($client_id = 0, $relative = true): string
    {
        if($relative) {
            return StringHelpers::makePath([config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id)]);
        } else {
            return StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id)])));
        }
    }

    /**
     * Get the path of this user's data export directory
     *
     * @param bool $relative If true, path is given relative to 'storage/app'
     * @return string
     */
    public function getExportFile($file, $client_id = 0, $relative = true, $chunk_index = 0): string
    {
        if(!in_array($file, [self::EXPORT_FILE_VOCABULARY, self::EXPORT_FILE_TAGS, self::EXPORT_FILE_LIEBIAOS])) {
            throw new \InvalidArgumentException();
        }
        $export_dir = $this->getExportDirectory(strval($client_id), true);
        $export_file = "{$file}_{$chunk_index}.json";
        if($relative) {
            return StringHelpers::makePath([$export_dir, $export_file]);
        } else {
            return StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', $export_dir, $export_file])));
        }
    }

    /**
     * Get the path of this user's data export file
     *
     * @param bool $relative If true, path is given relative to 'storage/app'
     * @return string
     */
    public function getExportStatsFile($client_id = 0, $relative = true): string
    {
        if($relative) {
            return StringHelpers::makePath([config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id), 'Filestats.json']);
        } else {
            return StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id), 'Filestats.json'])));
        }
    }

    public function cleanExportDir($client_id = 0): bool
    {
        // delete all files except for jobs file
        $files =  Storage::allFiles($this->getExportDirectory(strval($client_id)));
        $jobs_file = $this->getJobsFile(strval($client_id));
        foreach($files as $file) {
            if(strcmp($jobs_file, $file) !== 0) {
                Storage::delete($file);
            }
        }
        $fileStats = [
            'date_from' => '',
            'date_to' => '',
            'use_server_time' => false,
            'export_started' => '',
            'export_finished' => '',
            'size' => 0,
            'vocabulary' => [
                'chunks' => 0
            ],
            'liebiaos' => [
                'chunks' => 0
            ],
            'tags' => [
                'chunks' => 0
            ]
        ];
        Storage::put($this->getExportStatsFile(strval($client_id)), json_encode($fileStats));

        return true;
    }

    /**
     * Get the path of this user's jobs file
     *
     * @param bool $relative If true, path is given relative to 'storage/app'
     * @return string
     */
    public function getJobsFile($client_id = 0, $relative = true)
    {
        $jobsPath = '';
        if($relative) {
            $jobsPath = StringHelpers::makePath([config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id), 'jobs.json']);
        } else {
            $jobsPath = StringHelpers::normalizePathSeperators(storage_path(StringHelpers::makePath(['app', config('user.user_storage_path'), $this->data_dir, 'export', strval($client_id), 'jobs.json'])));
        }
        return $jobsPath;
    }

    public function createJobsFileIfNotExists($client_id = 0)
    {
        /*
        $export_dir = $this->getExportDirectory($client_id);
        if(!Storage::exists($export_dir)) {
            Storage::makeDirectory($export_dir);
        }
        */

        if(!Storage::exists($this->getJobsFile(strval($client_id)))) {
            $jobs_meta = [
                'ExportVocabularyJob' => [
                    'status' => self::JOB_STATUS_NONE,
                    'started' => '',
                    'finished' => '',
                    'date_from' => '',
                    'date_to' => '',
                    'use_server_time' => false
                ]
            ];
            Storage::put($this->getJobsFile(strval($client_id)), json_encode($jobs_meta));
        }
    }

    public static function generateClientId($platform_fingerprint, $user = null): int {
        // 16,777,215 <- max UNSIGNED MEDIUM INT in MySQL
        // 	2^64-1 <- max UNSIGNED BIG INT in MySQL
        // 4,294,967,295 <- max UNSIGNED INT in MySQL
        $randInt = random_int(1000, 4294967295 - 100);
        $client = null;
        do {
            $client = DB::table('clients')->where('client_id', $randInt)->value('client_id');
        } while (!empty($client));

        $client_id = DB::table('clients')->insertGetId([
            'client_id' => $randInt,
            'platform_fingerprint' => $platform_fingerprint,
            'created_at' => Carbon::now(),
            'user_id' => $user->is ?? null
        ]);

        return $randInt;
    }

    public static function createNewUser($user_data): User {
        if (empty($user_data)) throw new Exception('Failed to create new user. User data provided was empty.');
        $user_data_dir = null;
        do {
            $user_data_dir = StringHelpers::randomFilename();
        } while(Storage::exists($user_data_dir));

        $role = Role::where('name', $user_data['role'] ?? Role::USER)->first();
        if (empty($role)) throw new Exception('Failed to create new user. Invalid role.');

        $user = User::create([
            'data_dir' => $user_data_dir,
            'email' => $user_data['email'] ?? null,
            'name' => $user_data['name'] ?? null,
            'password' => isset($user_data['password']) ? Hash::make($user_data['password']) : null,
        ]);

        Storage::makeDirectory(config('user.user_storage_path') . "\\$user_data_dir");
        Storage::makeDirectory($user->getAudioFileDirectory());

        $user->roles()->save($role);

        return $user;
    }
}


