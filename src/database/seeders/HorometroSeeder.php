<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Equipo;
use App\Models\AreaTrabajo;
use App\Models\User;

class HorometroSeeder extends Seeder
{
    public function run(): void
    {
        // ── Usuario Administrador ────────────────────────────────
        $admin = User::create([
            'name' => 'Administrador',
            'dni' => '00000000',
            'email' => 'admin@horometro.local',
            'password' => 'admin123',
            'rol' => 'admin',
            'activo' => true,
        ]);

        // ── Áreas de trabajo ─────────────────────────────────────
        $areas = [
            'Tajo Norte', 'Tajo Sur', 'Botadero Principal', 'Botadero Sur',
            'Planta Concentradora', 'Cantera', 'Accesos Principales',
            'Presa de Relaves', 'Almacén General', 'Taller Mecánico',
            'Zona de Carguío', 'Campamento',
        ];
        foreach ($areas as $area) {
            AreaTrabajo::create(['nombre' => $area]);
        }

        // ── Equipos de muestra ───────────────────────────────────
        $equipos = [
            ['codigo' => 'EXC-001', 'tipo_equipo' => 'excavadora', 'marca_modelo' => 'Komatsu PC350', 'numero_serie_placa' => 'KMT-2024-001'],
            ['codigo' => 'EXC-002', 'tipo_equipo' => 'excavadora', 'marca_modelo' => 'CAT 336F', 'numero_serie_placa' => 'CAT-2023-045'],
            ['codigo' => 'CAM-001', 'tipo_equipo' => 'camion_minero', 'marca_modelo' => 'CAT 793F', 'numero_serie_placa' => 'CAT-2022-100'],
            ['codigo' => 'CAM-002', 'tipo_equipo' => 'camion_volquete', 'marca_modelo' => 'Volvo FMX 500', 'numero_serie_placa' => 'VOL-2024-012'],
            ['codigo' => 'CAM-003', 'tipo_equipo' => 'camion_volquete', 'marca_modelo' => 'Scania P460', 'numero_serie_placa' => 'SCA-2023-088'],
            ['codigo' => 'CAR-001', 'tipo_equipo' => 'cargador_frontal', 'marca_modelo' => 'CAT 966H', 'numero_serie_placa' => 'CAT-2021-200'],
            ['codigo' => 'CAR-002', 'tipo_equipo' => 'cargador_frontal', 'marca_modelo' => 'Komatsu WA470', 'numero_serie_placa' => 'KMT-2023-055'],
            ['codigo' => 'MOT-001', 'tipo_equipo' => 'motoniveladora', 'marca_modelo' => 'CAT 16M3', 'numero_serie_placa' => 'CAT-2024-300'],
            ['codigo' => 'TRA-001', 'tipo_equipo' => 'tractor_oruga', 'marca_modelo' => 'CAT D8T', 'numero_serie_placa' => 'CAT-2022-400'],
            ['codigo' => 'PER-001', 'tipo_equipo' => 'perforadora', 'marca_modelo' => 'Atlas Copco DM45', 'numero_serie_placa' => 'ATC-2023-010'],
            ['codigo' => 'GRU-001', 'tipo_equipo' => 'grua', 'marca_modelo' => 'Liebherr LTM 1100', 'numero_serie_placa' => 'LBH-2024-005'],
            ['codigo' => 'GEN-001', 'tipo_equipo' => 'generador', 'marca_modelo' => 'CAT C32 1000kW', 'numero_serie_placa' => 'CAT-2023-GEN01'],
        ];
        $equiposCreados = [];
        foreach ($equipos as $equipo) {
            $equiposCreados[] = Equipo::create($equipo);
        }

        // ── Operadores de muestra ────────────────────────────────
        $operadores = [
            ['name' => 'Carlos Huamán Quispe',   'dni' => '12345678', 'equipos' => [0, 1]],
            ['name' => 'Miguel Torres Ramos',    'dni' => '23456789', 'equipos' => [2, 3]],
            ['name' => 'José Condori Mamani',    'dni' => '34567890', 'equipos' => [4, 5]],
            ['name' => 'Pedro Flores Vargas',    'dni' => '45678901', 'equipos' => [6, 7]],
            ['name' => 'Roberto Chávez Luna',    'dni' => '56789012', 'equipos' => [8, 9]],
            ['name' => 'Luis Mendoza Paredes',   'dni' => '67890123', 'equipos' => [10, 11]],
        ];

        foreach ($operadores as $op) {
            $user = User::create([
                'name' => $op['name'],
                'dni' => $op['dni'],
                'email' => $op['dni'] . '@horometro.local',
                'password' => 'operador123',
                'rol' => 'operador',
                'activo' => true,
            ]);
            // Asignar equipos
            $equipoIdsAsignar = array_map(fn($idx) => $equiposCreados[$idx]->id, $op['equipos']);
            $user->equipos()->attach($equipoIdsAsignar);
        }
    }
}
