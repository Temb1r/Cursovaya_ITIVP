<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $employee = Employee::where('username', $request->username)->first();

        if (!$employee || !Hash::check($request->password, $employee->password)) {
            return response()->json(['error' => 'Неверные учётные данные'], 401);
        }

        // Sanctum: вход через сессию (куки)
       Auth::login($employee);

    // Возвращаем ТО ЖЕ САМОЕ, что и /user
    return response()->json([
        'id' => $employee->id,
        'first_name' => $employee->first_name,
        'last_name' => $employee->last_name,
        'email' => $employee->email,
        'roles' => $employee->roles->pluck('name')->toArray(),
    ]);
    }
}