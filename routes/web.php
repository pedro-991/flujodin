<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Rutas para el sistema de flujo de dinero
    Route::resource('empleos', \App\Http\Controllers\EmpleoController::class);
    Route::get('/empleos/{empleo}/ingresos', [\App\Http\Controllers\EmpleoController::class, 'ingresos'])->name('empleos.ingresos');
    Route::get('/ingresos/{ingreso}/gastos', [\App\Http\Controllers\EmpleoController::class, 'gastos'])->name('empleos.gastos');
    Route::post('/empleos/{empleo}/ingresos', [\App\Http\Controllers\EmpleoController::class, 'storeIngreso'])->name('empleos.storeIngreso');
    Route::post('/ingresos/{ingreso}/obligaciones', [\App\Http\Controllers\EmpleoController::class, 'storeObligacion'])->name('empleos.storeObligacion');
    Route::post('/ingresos/{ingreso}/inversiones', [\App\Http\Controllers\EmpleoController::class, 'storeInversion'])->name('empleos.storeInversion');
});

require __DIR__.'/auth.php';
