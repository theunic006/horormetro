<?php

namespace App\Http\Controllers;

use App\Models\Equipo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EquipoController extends Controller
{
    public function index()
    {
        $equipos = Equipo::withCount('registros')
            ->orderBy('codigo')
            ->paginate(20);

        return Inertia::render('Equipos/Index', [
            'equipos' => $equipos,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'codigo' => 'required|string|max:50|unique:equipos',
            'tipo_equipo' => 'required|in:excavadora,cargador_frontal,camion_minero,retroexcavadora,motoniveladora,rodillo_compactador,tractor_oruga,camion_volquete,perforadora,grua,montacargas,generador,compresor,bomba,otro',
            'marca_modelo' => 'nullable|string|max:150',
            'numero_serie_placa' => 'nullable|string|max:100',
        ]);

        Equipo::create($validated);

        return redirect()->route('equipos.index')
            ->with('success', 'Equipo registrado exitosamente.');
    }

    public function update(Request $request, Equipo $equipo)
    {
        $validated = $request->validate([
            'codigo' => 'required|string|max:50|unique:equipos,codigo,' . $equipo->id,
            'tipo_equipo' => 'required|in:excavadora,cargador_frontal,camion_minero,retroexcavadora,motoniveladora,rodillo_compactador,tractor_oruga,camion_volquete,perforadora,grua,montacargas,generador,compresor,bomba,otro',
            'marca_modelo' => 'nullable|string|max:150',
            'numero_serie_placa' => 'nullable|string|max:100',
        ]);

        $equipo->update($validated);

        return redirect()->route('equipos.index')
            ->with('success', 'Equipo actualizado exitosamente.');
    }

    public function destroy(Equipo $equipo)
    {
        $equipo->update(['activo' => false]);

        return redirect()->route('equipos.index')
            ->with('success', 'Equipo desactivado exitosamente.');
    }
}
