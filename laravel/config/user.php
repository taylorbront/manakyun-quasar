<?php

return [

    /*
    |--------------------------------------------------------------------------
    | User Storage Path
    |--------------------------------------------------------------------------
    |
    | This is the path relative to the storage root where user data is stored.
    | User data includes audio uploads, image uploads, etc.
    | Relative to root storage/app directory
    |
    */

    'user_storage_path' => env('USER_STORAGE_PATH', 'private\\users'),

    'max_vocabulary' => [
        'free' => 200,
        'premium' => 500
    ],
    'max_liebiaos' => [
        'free' => 5,
        'premium' => 1000
    ],
    'max_tags' => [
        'free' => 5,
        'premium' => 1000
    ],

    // in seconds
    'auth_link_validity_period' => 60 * 3,
];
