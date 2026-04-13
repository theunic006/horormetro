<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RegistroHorometro extends Model
{
    protected $table = 'registros_horometro';

    protected $fillable = [
        'user_id',
        'equipo_id',
        'area_trabajo_id',
        'turno',
        'fecha',
        'operador_nombre',
        'operador_dni',
        'supervisor_nombre',
        'supervisor_codigo',
        'horometro_inicio',
        'horometro_cierre',
        'horas_standby',
        'horas_mantenimiento',
        'horas_traslado',
        'combustible_inicio',
        'combustible_añadido',
        'combustible_cierre',
        'vale_combustible',
        'aceite_añadido',
        'estado_operativo',
        'proximo_mantenimiento_h',
        'observaciones',
        'firma_operador',
        'firma_supervisor',
        'hora_cierre',
    ];

    protected $casts = [
        'fecha' => 'date',
        'horometro_inicio' => 'decimal:1',
        'horometro_cierre' => 'decimal:1',
        'horas_operativas' => 'decimal:1',
        'horas_standby' => 'decimal:1',
        'horas_mantenimiento' => 'decimal:1',
        'horas_traslado' => 'decimal:1',
        'combustible_inicio' => 'decimal:1',
        'combustible_añadido' => 'decimal:1',
        'combustible_cierre' => 'decimal:1',
        'aceite_añadido' => 'decimal:1',
        'proximo_mantenimiento_h' => 'decimal:1',
    ];

    protected $appends = ['estado_operativo_label', 'turno_label'];

    public function equipo(): BelongsTo
    {
        return $this->belongsTo(Equipo::class);
    }

    public function areaTrabajo(): BelongsTo
    {
        return $this->belongsTo(AreaTrabajo::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * ¿El registro fue creado hace menos de 5 minutos?
     */
    public function esEditable(): bool
    {
        return $this->created_at->diffInMinutes(now()) < 5;
    }

    public function getEstadoOperativoLabelAttribute(): string
    {
        return match ($this->estado_operativo) {
            'operativo' => 'Operativo',
            'falla_mecanica' => 'Falla Mecánica',
            'falla_electrica' => 'Falla Eléctrica',
            'mantenimiento_preventivo' => 'Mantenimiento Preventivo',
            'mantenimiento_correctivo' => 'Mantenimiento Correctivo',
            'paralizado' => 'Paralizado',
            'en_espera' => 'En Espera',
            default => $this->estado_operativo ?? 'Sin estado',
        };
    }

    public function getTurnoLabelAttribute(): string
    {
        return match ($this->turno) {
            'dia' => 'Día',
            'noche' => 'Noche',
            default => $this->turno ?? 'Sin turno',
        };
    }
}
