<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RegistroHorometroController;
use App\Http\Controllers\EquipoController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

// ── Auth (público) ──────────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout')->middleware('auth');

// ── Rutas protegidas (autenticación requerida) ──────────────────
Route::middleware('auth')->group(function () {

    // Dashboard
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    // Registros de horómetro
    Route::resource('registros', RegistroHorometroController::class);

    // ── Solo Admin ──────────────────────────────────────────────
    Route::middleware('admin')->group(function () {
        // Equipos
        Route::resource('equipos', EquipoController::class)->except(['create', 'show', 'edit']);

        // Usuarios
        Route::resource('usuarios', UserController::class)->except(['create', 'show', 'edit']);
    });
});
