<?php

namespace App\Http\Controllers;

use App\Models\RegistroHorometro;
use App\Models\Equipo;
use App\Models\AreaTrabajo;
use App\Http\Requests\StoreRegistroRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RegistroHorometroController extends Controller
{
    /**
     * Obtener equipos accesibles según el rol del usuario.
     */
    private function equiposDelUsuario()
    {
        $user = auth()->user();
        if ($user->esAdmin()) {
            return Equipo::where('activo', true)->orderBy('codigo')->get();
        }
        return $user->equipos()->where('activo', true)->orderBy('codigo')->get();
    }

    public function index(Request $request)
    {
        $user = auth()->user();
        $query = RegistroHorometro::with(['equipo', 'areaTrabajo', 'user']);

        // Operador solo ve registros de sus equipos asignados
        if (!$user->esAdmin()) {
            $equipoIds = $user->equipoIds();
            $query->whereIn('equipo_id', $equipoIds);
        }

        if ($request->filled('equipo_id')) {
            $query->where('equipo_id', $request->equipo_id);
        }
        if ($request->filled('fecha_desde')) {
            $query->where('fecha', '>=', $request->fecha_desde);
        }
        if ($request->filled('fecha_hasta')) {
            $query->where('fecha', '<=', $request->fecha_hasta);
        }
        if ($request->filled('turno')) {
            $query->where('turno', $request->turno);
        }
        if ($request->filled('estado_operativo')) {
            $query->where('estado_operativo', $request->estado_operativo);
        }
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('operador_nombre', 'like', "%{$search}%")
                  ->orWhereHas('equipo', function ($eq) use ($search) {
                      $eq->where('codigo', 'like', "%{$search}%")
                         ->orWhere('marca_modelo', 'like', "%{$search}%");
                  });
            });
        }

        $registros = $query->orderBy('fecha', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate(15)
            ->withQueryString();

        $equipos = $this->equiposDelUsuario();

        return Inertia::render('Registros/Index', [
            'registros' => $registros,
            'equipos' => $equipos,
            'filters' => $request->only(['equipo_id', 'fecha_desde', 'fecha_hasta', 'turno', 'estado_operativo', 'search']),
        ]);
    }

    public function create()
    {
        $equipos = $this->equiposDelUsuario();
        $areas = AreaTrabajo::where('activo', true)->orderBy('nombre')->get();

        return Inertia::render('Registros/Create', [
            'equipos' => $equipos,
            'areas' => $areas,
        ]);
    }

    public function store(StoreRegistroRequest $request)
    {
        $user = auth()->user();
        $equipoId = $request->validated()['equipo_id'];

        // Operador solo puede registrar en sus equipos asignados
        if (!$user->esAdmin() && !$user->tieneEquipo($equipoId)) {
            return back()->with('error', 'No tiene permiso para registrar en este equipo.');
        }

        $registro = RegistroHorometro::create(array_merge(
            $request->validated(),
            ['user_id' => $user->id]
        ));

        return redirect()->route('registros.index')
            ->with('success', 'Registro de horómetro guardado exitosamente.');
    }

    public function show(RegistroHorometro $registro)
    {
        $user = auth()->user();

        // Operador solo puede ver registros de sus equipos
        if (!$user->esAdmin() && !$user->tieneEquipo($registro->equipo_id)) {
            abort(403, 'No tiene permiso para ver este registro.');
        }

        $registro->load(['equipo', 'areaTrabajo', 'user']);

        return Inertia::render('Registros/Show', [
            'registro' => $registro,
            'puede_editar' => $user->esAdmin() || $registro->esEditable(),
        ]);
    }

    public function edit(RegistroHorometro $registro)
    {
        $user = auth()->user();

        // Operador solo puede editar dentro de 5 minutos
        if (!$user->esAdmin()) {
            if (!$user->tieneEquipo($registro->equipo_id)) {
                abort(403, 'No tiene permiso para editar este registro.');
            }
            if (!$registro->esEditable()) {
                return redirect()->route('registros.show', $registro)
                    ->with('error', 'No puede editar este registro. Han pasado más de 5 minutos desde su creación.');
            }
        }

        $equipos = $this->equiposDelUsuario();
        $areas = AreaTrabajo::where('activo', true)->orderBy('nombre')->get();

        return Inertia::render('Registros/Edit', [
            'registro' => $registro,
            'equipos' => $equipos,
            'areas' => $areas,
        ]);
    }

    public function update(StoreRegistroRequest $request, RegistroHorometro $registro)
    {
        $user = auth()->user();

        if (!$user->esAdmin()) {
            if (!$user->tieneEquipo($registro->equipo_id)) {
                abort(403, 'No tiene permiso para editar este registro.');
            }
            if (!$registro->esEditable()) {
                return back()->with('error', 'No puede editar este registro. Han pasado más de 5 minutos desde su creación.');
            }
        }

        $registro->update($request->validated());

        return redirect()->route('registros.index')
            ->with('success', 'Registro actualizado exitosamente.');
    }

    public function destroy(RegistroHorometro $registro)
    {
        $user = auth()->user();

        // Solo admin puede eliminar
        if (!$user->esAdmin()) {
            return back()->with('error', 'Solo un administrador puede eliminar registros.');
        }

        $registro->delete();

        return redirect()->route('registros.index')
            ->with('success', 'Registro eliminado exitosamente.');
    }
}
