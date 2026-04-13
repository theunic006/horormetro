<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreRegistroRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            // Sección 1
            'equipo_id' => 'required|exists:equipos,id',
            'area_trabajo_id' => 'required|exists:areas_trabajo,id',
            'turno' => 'required|in:dia,noche',

            // Sección 2
            'fecha' => 'required|date',
            'operador_nombre' => 'required|string|max:150',
            'operador_dni' => 'nullable|string|max:20',
            'supervisor_nombre' => 'nullable|string|max:150',
            'supervisor_codigo' => 'nullable|string|max:50',

            // Sección 3
            'horometro_inicio' => 'required|numeric|min:0',
            'horometro_cierre' => 'required|numeric|gte:horometro_inicio',
            'horas_standby' => 'nullable|numeric|min:0',
            'horas_mantenimiento' => 'nullable|numeric|min:0',
            'horas_traslado' => 'nullable|numeric|min:0',

            // Sección 4
            'combustible_inicio' => 'nullable|numeric|min:0',
            'combustible_añadido' => 'nullable|numeric|min:0',
            'combustible_cierre' => 'nullable|numeric|min:0',
            'vale_combustible' => 'nullable|string|max:100',
            'aceite_añadido' => 'nullable|numeric|min:0',

            // Sección 5
            'estado_operativo' => 'required|in:operativo,falla_mecanica,falla_electrica,mantenimiento_preventivo,mantenimiento_correctivo,paralizado,en_espera',
            'proximo_mantenimiento_h' => 'nullable|numeric|min:0',
            'observaciones' => 'nullable|string|max:2000',

            // Sección 6
            'firma_operador' => 'nullable|string|max:150',
            'firma_supervisor' => 'nullable|string|max:150',
            'hora_cierre' => 'nullable|date_format:H:i',
        ];
    }

    public function messages(): array
    {
        return [
            'equipo_id.required' => 'Debe seleccionar un equipo.',
            'area_trabajo_id.required' => 'Debe seleccionar un área de trabajo.',
            'turno.required' => 'Debe seleccionar el turno.',
            'fecha.required' => 'La fecha es obligatoria.',
            'operador_nombre.required' => 'El nombre del operador es obligatorio.',
            'horometro_inicio.required' => 'El horómetro de inicio es obligatorio.',
            'horometro_cierre.required' => 'El horómetro de cierre es obligatorio.',
            'horometro_cierre.gte' => 'El horómetro de cierre debe ser mayor o igual al de inicio.',
            'estado_operativo.required' => 'Debe seleccionar el estado operativo.',
        ];
    }
}
