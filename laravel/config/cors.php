<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Here you may configure your settings for cross-origin resource sharing
    | or "CORS". This determines what cross-origin operations may execute
    | in web browsers. You are free to adjust these settings as needed.
    |
    | To learn more: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    |
    */

    'paths' => ['*'],
    'allowed_methods' => ['*'],
    //'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:3000'), env('APP_URL')],
    'allowed_origins' => ['*'], // note this will not return a wildcard literal, laravel will return the origin that was sent by the browser
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['X-XSRF-TOKEN', 'content-type', 'Authorization'],
    'exposed_headers' => ['Authorization', 'Set-Cookie', 'Vary', 'Server', 'Date', 'X-Powered-By'],
    'max_age' => 7200,
    'supports_credentials' => true,
];
