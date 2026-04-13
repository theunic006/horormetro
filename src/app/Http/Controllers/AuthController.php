<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'dni' => 'required|string|max:20',
            'password' => 'required|string',
        ], [
            'dni.required' => 'Ingrese su DNI.',
            'password.required' => 'Ingrese su contraseña.',
        ]);

        // Buscar usuario por DNI e intentar autenticar
        $user = \App\Models\User::where('dni', $credentials['dni'])->first();

        if (!$user) {
            return back()->withErrors([
                'dni' => 'No existe un usuario con ese DNI.',
            ]);
        }

        if (!$user->activo) {
            return back()->withErrors([
                'dni' => 'Su cuenta se encuentra desactivada. Contacte al administrador.',
            ]);
        }

        if (Auth::attempt(['dni' => $credentials['dni'], 'password' => $credentials['password']], $request->boolean('remember'))) {
            $request->session()->regenerate();

            return redirect()->intended('/');
        }

        return back()->withErrors([
            'password' => 'La contraseña es incorrecta.',
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
