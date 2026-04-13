<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EsAdmin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || !$request->user()->esAdmin()) {
            if ($request->expectsJson() || $request->header('X-Inertia')) {
                abort(403, 'No tiene permisos de administrador.');
            }
            return redirect('/')->with('error', 'No tiene permisos para acceder a esa sección.');
        }

        return $next($request);
    }
}
