<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AreaTrabajo extends Model
{
    protected $table = 'areas_trabajo';

    protected $fillable = [
        'nombre',
        'activo',
    ];

    protected $casts = [
        'activo' => 'boolean',
    ];

    public function registros(): HasMany
    {
        return $this->hasMany(RegistroHorometro::class);
    }
}
