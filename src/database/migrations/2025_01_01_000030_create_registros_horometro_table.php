<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registros_horometro', function (Blueprint $table) {
            $table->id();

            // Sección 1: Identificación del equipo
            $table->foreignId('equipo_id')->constrained('equipos')->cascadeOnDelete();
            $table->foreignId('area_trabajo_id')->constrained('areas_trabajo');
            $table->enum('turno', ['dia', 'noche']);

            // Sección 2: Datos del registro
            $table->date('fecha');
            $table->string('operador_nombre', 150);
            $table->string('operador_dni', 20)->nullable();
            $table->string('supervisor_nombre', 150)->nullable();
            $table->string('supervisor_codigo', 50)->nullable();

            // Sección 3: Lectura de horómetro
            $table->decimal('horometro_inicio', 10, 1);
            $table->decimal('horometro_cierre', 10, 1);
            $table->decimal('horas_operativas', 10, 1)->storedAs('horometro_cierre - horometro_inicio');
            $table->decimal('horas_standby', 10, 1)->default(0);
            $table->decimal('horas_mantenimiento', 10, 1)->default(0);
            $table->decimal('horas_traslado', 10, 1)->default(0);

            // Sección 4: Combustible y fluidos
            $table->decimal('combustible_inicio', 10, 1)->default(0);
            $table->decimal('combustible_añadido', 10, 1)->default(0);
            $table->decimal('combustible_cierre', 10, 1)->default(0);
            $table->string('vale_combustible', 100)->nullable();
            $table->decimal('aceite_añadido', 10, 1)->default(0);

            // Sección 5: Estado del equipo
            $table->enum('estado_operativo', [
                'operativo', 'falla_mecanica', 'falla_electrica',
                'mantenimiento_preventivo', 'mantenimiento_correctivo',
                'paralizado', 'en_espera'
            ])->default('operativo');
            $table->decimal('proximo_mantenimiento_h', 10, 1)->nullable();
            $table->text('observaciones')->nullable();

            // Sección 6: Firma y validación
            $table->string('firma_operador', 150)->nullable();
            $table->string('firma_supervisor', 150)->nullable();
            $table->time('hora_cierre')->nullable();

            $table->timestamps();

            $table->index(['equipo_id', 'fecha']);
            $table->index('fecha');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registros_horometro');
    }
};
