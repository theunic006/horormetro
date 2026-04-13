<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Equipo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $usuarios = User::with('equipos')
            ->orderBy('name')
            ->paginate(20);

        $equipos = Equipo::where('activo', true)->orderBy('codigo')->get();

        return Inertia::render('Usuarios/Index', [
            'usuarios' => $usuarios,
            'equipos' => $equipos,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'dni' => 'required|string|max:20|unique:users,dni',
            'email' => 'nullable|email|max:255|unique:users,email',
            'password' => 'required|string|min:6',
            'rol' => 'required|in:admin,operador',
            'equipo_ids' => 'array',
            'equipo_ids.*' => 'exists:equipos,id',
        ], [
            'name.required' => 'El nombre es obligatorio.',
            'dni.required' => 'El DNI es obligatorio.',
            'dni.unique' => 'Ya existe un usuario con ese DNI.',
            'password.required' => 'La contraseña es obligatoria.',
            'password.min' => 'La contraseña debe tener al menos 6 caracteres.',
            'email.unique' => 'Ya existe un usuario con ese correo.',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'dni' => $validated['dni'],
            'email' => $validated['email'] ?? $validated['dni'] . '@horometro.local',
            'password' => $validated['password'],
            'rol' => $validated['rol'],
            'activo' => true,
        ]);

        if (!empty($validated['equipo_ids'])) {
            $user->equipos()->sync($validated['equipo_ids']);
        }

        return redirect()->route('usuarios.index')
            ->with('success', 'Usuario creado exitosamente.');
    }

    public function update(Request $request, User $usuario)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'dni' => ['required', 'string', 'max:20', Rule::unique('users', 'dni')->ignore($usuario->id)],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('users', 'email')->ignore($usuario->id)],
            'password' => 'nullable|string|min:6',
            'rol' => 'required|in:admin,operador',
            'activo' => 'boolean',
            'equipo_ids' => 'array',
            'equipo_ids.*' => 'exists:equipos,id',
        ]);

        $userData = [
            'name' => $validated['name'],
            'dni' => $validated['dni'],
            'email' => $validated['email'] ?? $validated['dni'] . '@horometro.local',
            'rol' => $validated['rol'],
            'activo' => $validated['activo'] ?? true,
        ];

        if (!empty($validated['password'])) {
            $userData['password'] = $validated['password'];
        }

        $usuario->update($userData);
        $usuario->equipos()->sync($validated['equipo_ids'] ?? []);

        return redirect()->route('usuarios.index')
            ->with('success', 'Usuario actualizado exitosamente.');
    }

    public function destroy(User $usuario)
    {
        if ($usuario->id === auth()->id()) {
            return redirect()->route('usuarios.index')
                ->with('error', 'No puede eliminar su propia cuenta.');
        }

        $usuario->update(['activo' => false]);

        return redirect()->route('usuarios.index')
            ->with('success', 'Usuario desactivado exitosamente.');
    }
}
