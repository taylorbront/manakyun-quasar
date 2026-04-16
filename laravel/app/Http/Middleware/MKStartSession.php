<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Session\Middleware\StartSession as StartSession;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Contracts\Session\Session;
use Symfony\Component\HttpFoundation\Cookie;
use Illuminate\Support\Facades\Log;

class MKStartSession extends StartSession
{
    /**
     * Add the session cookie to the application response.
     *
     * @param  \Symfony\Component\HttpFoundation\Response  $response
     * @param  \Illuminate\Contracts\Session\Session  $session
     * @return void
     */
/*     protected function addCookieToResponse(Response $response, Session $session)
    {
        $request = request();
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

        if ($this->sessionIsPersistent($config = $this->manager->getSessionConfig())) {
            $response->headers->setCookie(new Cookie(
                $session->getName(), $session->getId(), $this->getCookieExpirationDate(),
                $config['path'], $config['domain'], $config['secure'] ?? false,
                $config['http_only'] ?? true, false, $same_site_policy
            ));
        }
    } */
}
