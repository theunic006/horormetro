<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'dni',
        'password',
        'rol',
        'activo',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = ['rol_label'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'activo' => 'boolean',
        ];
    }

    /**
     * Equipos asignados a este usuario.
     */
    public function equipos(): BelongsToMany
    {
        return $this->belongsToMany(Equipo::class, 'equipo_usuario')->withTimestamps();
    }

    /**
     * Registros de horómetro creados por este usuario.
     */
    public function registros(): HasMany
    {
        return $this->hasMany(RegistroHorometro::class);
    }

    /**
     * ¿Es administrador?
     */
    public function esAdmin(): bool
    {
        return $this->rol === 'admin';
    }

    /**
     * ¿Tiene asignado un equipo específico?
     */
    public function tieneEquipo(int $equipoId): bool
    {
        return $this->equipos()->where('equipo_id', $equipoId)->exists();
    }

    /**
     * Obtener IDs de equipos asignados.
     */
    public function equipoIds(): array
    {
        return $this->equipos()->pluck('equipo_id')->toArray();
    }

    public function getRolLabelAttribute(): string
    {
        return match ($this->rol) {
            'admin' => 'Administrador',
            'operador' => 'Operador',
            default => $this->rol ?? 'Sin rol',
        };
    }
}
