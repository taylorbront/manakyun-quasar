<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;
use Illuminate\Contracts\Support\Responsable;
use Symfony\Component\HttpFoundation\Cookie;
use Illuminate\Support\Facades\Log;
use Illuminate\Session\TokenMismatchException;
use Illuminate\Cookie\CookieValuePrefix;
use Illuminate\Contracts\Encryption\DecryptException;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array
     */
    protected $except = [
        //
    ];

    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     *
     * @throws \Illuminate\Session\TokenMismatchException
     */
    public function handle($request, Closure $next)
    {


        if (
            $this->isReading($request) ||
            $this->runningUnitTests() ||
            $this->inExceptArray($request) ||
            $this->tokensMatch($request)
        ) {
            return tap($next($request), function ($response) use ($request) {
                if ($this->shouldAddXsrfTokenCookie()) {
                    $this->addCookieToResponse($request, $response);
                }
            });
        }

        Log::info('TokenMismatchException');
        Log::info('URL: '.$request->fullUrl());
        Log::info('Headers:');
        Log::info($request->headers);
        Log::info('request->all(): ');
        Log::info($request->all());

        throw new TokenMismatchException('CSRF token mismatch.');
    }

        /**
     * Determine if the session and input CSRF tokens match.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return bool
     */
    protected function tokensMatch($request)
    {
        $token = $this->getTokenFromRequest($request);
        if(empty($token)) {
            Log::info('token is empty');
        }

        $session_token = $request->session()->token();
        if(empty($session_token)) {
            Log::info('session token is empty');
        }

        return is_string($request->session()->token()) &&
               is_string($token) &&
               hash_equals($request->session()->token(), $token);
    }

    /**
     * Get the CSRF token from the request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return string
     */
    protected function getTokenFromRequest($request)
    {
        $token = $request->input('_token') ?: $request->header('X-CSRF-TOKEN');

        if (! $token && $header = $request->header('X-XSRF-TOKEN')) {
            try {
                $token = CookieValuePrefix::remove($this->encrypter->decrypt($header, static::serialized()));
            } catch (DecryptException $e) {
                Log::info('Cookie DecryptException');
                $token = '';
            }
        }

        return $token;
    }

        /**
     * Add the CSRF token to the response cookies.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Symfony\Component\HttpFoundation\Response  $response
     * @return \Symfony\Component\HttpFoundation\Response
     */
/*     protected function addCookieToResponse($request, $response)
    {
        $config = config('session');

        if ($response instanceof Responsable) {
            $response = $response->toResponse($request);
        }

        //Log::info(print_r($request->headers,true));

        $origin = $request->header('origin');
        $mobile_token_domains = explode(',', env('MOBILE_SANCTUM_TOKEN_DOMAINS'));

        $same_site_policy = $config['same_site'] ?? null;
        if(
            count($mobile_token_domains) > 0 &&
            in_array($origin, $mobile_token_domains) &&
            strcmp($request->path(),'sanctum/csrf-cookie') == 0
        ) {
            $same_site_policy = 'none';
        }

        $response->headers->setCookie(
            new Cookie(
                'XSRF-TOKEN', $request->session()->token(), $this->availableAt(60 * $config['lifetime']),
                $config['path'], $config['domain'], $config['secure'], false, false, $same_site_policy
            )
        );

        return $response;
    } */
}
