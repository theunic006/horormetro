<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('equipos', function (Blueprint $table) {
            $table->id();
            $table->string('codigo', 50)->unique();
            $table->enum('tipo_equipo', [
                'excavadora', 'cargador_frontal', 'camion_minero',
                'retroexcavadora', 'motoniveladora', 'rodillo_compactador',
                'tractor_oruga', 'camion_volquete', 'perforadora',
                'grua', 'montacargas', 'generador', 'compresor', 'bomba', 'otro'
            ]);
            $table->string('marca_modelo', 150)->nullable();
            $table->string('numero_serie_placa', 100)->nullable();
            $table->boolean('activo')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('equipos');
    }
};
