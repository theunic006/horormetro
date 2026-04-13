<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Equipo extends Model
{
    protected $fillable = [
        'codigo',
        'tipo_equipo',
        'marca_modelo',
        'numero_serie_placa',
        'activo',
    ];

    protected $casts = [
        'activo' => 'boolean',
    ];

    public function registros(): HasMany
    {
        return $this->hasMany(RegistroHorometro::class);
    }

    /**
     * Usuarios responsables de este equipo.
     */
    public function responsables(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'equipo_usuario')->withTimestamps();
    }

    public function getTipoEquipoLabelAttribute(): string
    {
        return match ($this->tipo_equipo) {
            'excavadora' => 'Excavadora',
            'cargador_frontal' => 'Cargador Frontal',
            'camion_minero' => 'Camión Minero',
            'retroexcavadora' => 'Retroexcavadora',
            'motoniveladora' => 'Motoniveladora',
            'rodillo_compactador' => 'Rodillo Compactador',
            'tractor_oruga' => 'Tractor de Oruga',
            'camion_volquete' => 'Camión Volquete',
            'perforadora' => 'Perforadora',
            'grua' => 'Grúa',
            'montacargas' => 'Montacargas',
            'generador' => 'Generador',
            'compresor' => 'Compresor',
            'bomba' => 'Bomba',
            'otro' => 'Otro',
            default => $this->tipo_equipo,
        };
    }
}
