<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Log;

class StripRoutePrefix
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // /app/api/user/session-info
        $prefix = '/' . trim(trim(config('app.app_prefix'), '\\/'));
        $redirect_url = $_SERVER['REDIRECT_URL'];
        $request_uri = $_SERVER['REQUEST_URI'];

        $redirect_url = $this->replacePrefixIfPresent($prefix, $redirect_url);
        $request_uri = $this->replacePrefixIfPresent($prefix, $request_uri);
        $request->server->set('REQUEST_URI', $request_uri);
        $request->server->set('REQUEST_URL', $redirect_url);
        return $next($request);
    }

    private function replacePrefixIfPresent($prefix, $str) {
        if (substr($str, 0, strlen($prefix)) == $prefix) {
            return $str = substr($str, strlen($prefix));
        }
        return $str;
    }
}
