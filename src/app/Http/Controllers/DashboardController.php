<?php

namespace App\Http\Controllers;

use App\Models\RegistroHorometro;
use App\Models\Equipo;
use App\Models\AreaTrabajo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $esAdmin = $user->esAdmin();

        // Base query scope: admin ve todo, operador solo sus equipos
        $equipoIds = $esAdmin ? null : $user->equipoIds();

        $registrosQuery = RegistroHorometro::query();
        if (!$esAdmin) {
            $registrosQuery->whereIn('equipo_id', $equipoIds);
        }

        $totalRegistros = (clone $registrosQuery)->count();
        $totalEquipos = $esAdmin
            ? Equipo::where('activo', true)->count()
            : count($equipoIds);

        $horasTotales = (clone $registrosQuery)->selectRaw('
            COALESCE(SUM(horometro_cierre - horometro_inicio), 0) as horas_operativas,
            COALESCE(SUM(horas_standby), 0) as horas_standby,
            COALESCE(SUM(horas_mantenimiento), 0) as horas_mantenimiento,
            COALESCE(SUM(horas_traslado), 0) as horas_traslado
        ')->first();

        $combustibleTotal = (clone $registrosQuery)->selectRaw('
            COALESCE(SUM(combustible_añadido), 0) as total_combustible,
            COALESCE(SUM(aceite_añadido), 0) as total_aceite
        ')->first();

        // Últimos 10 registros
        $ultimosQuery = RegistroHorometro::with(['equipo', 'areaTrabajo', 'user']);
        if (!$esAdmin) {
            $ultimosQuery->whereIn('equipo_id', $equipoIds);
        }
        $ultimosRegistros = $ultimosQuery->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // Horas por equipo (top 10)
        $horasPorEquipoQuery = RegistroHorometro::selectRaw('
            equipo_id,
            SUM(horometro_cierre - horometro_inicio) as total_horas
        ');
        if (!$esAdmin) {
            $horasPorEquipoQuery->whereIn('equipo_id', $equipoIds);
        }
        $horasPorEquipo = $horasPorEquipoQuery
            ->groupBy('equipo_id')
            ->orderByDesc('total_horas')
            ->limit(10)
            ->with('equipo')
            ->get();

        // Registros por estado operativo
        $porEstadoQuery = RegistroHorometro::selectRaw('estado_operativo, COUNT(*) as total');
        if (!$esAdmin) {
            $porEstadoQuery->whereIn('equipo_id', $equipoIds);
        }
        $porEstado = $porEstadoQuery->groupBy('estado_operativo')->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalRegistros' => $totalRegistros,
                'totalEquipos' => $totalEquipos,
                'horasOperativas' => round($horasTotales->horas_operativas ?? 0, 1),
                'horasStandby' => round($horasTotales->horas_standby ?? 0, 1),
                'horasMantenimiento' => round($horasTotales->horas_mantenimiento ?? 0, 1),
                'totalCombustible' => round($combustibleTotal->total_combustible ?? 0, 1),
                'totalAceite' => round($combustibleTotal->total_aceite ?? 0, 1),
            ],
            'ultimosRegistros' => $ultimosRegistros,
            'horasPorEquipo' => $horasPorEquipo,
            'porEstado' => $porEstado,
        ]);
    }
}
