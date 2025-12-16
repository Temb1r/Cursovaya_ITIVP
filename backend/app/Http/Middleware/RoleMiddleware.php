<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

// 🔥 ДИАГНОСТИКА
if (app()->environment('local')) {
    \Log::debug('✅ RoleMiddleware class LOADED');
}

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, ...$roles)
    {
        // Используем Auth::user() — более надёжно
        $user = Auth::user();

        if (!$user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        // Явно загружаем роли (если ещё не загружены)
        if (!$user->relationLoaded('roles')) {
            $user->load('roles');
        }

        $userRoleNames = $user->roles->pluck('name')->toArray();

        foreach ($roles as $role) {
            if (in_array($role, $userRoleNames)) {
                return $next($request);
            }
        }
        \Log::info('RoleMiddleware triggered', ['roles_param' => $roles]);

        return response()->json(['message' => 'Forbidden'], 403);
    }
}