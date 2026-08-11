<?php

namespace App\Http\Controllers;

use App\Models\Empleo;
use App\Models\Ingreso;
use App\Models\Obligacion;
use App\Models\Inversion;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmpleoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $empleos = Empleo::all();
        return Inertia::render('Empleos/Index', ['empleos' => $empleos]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Empleos/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'empresa' => 'required|string|max:255',
        ]);

        Empleo::create($request->all());

        return redirect()->route('empleos.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $empleo = Empleo::with('ingresos')->findOrFail($id);
        return Inertia::render('Empleos/Show', ['empleo' => $empleo]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    /**
     * Mostrar ingresos de un empleo
     */
    public function ingresos(string $id)
    {
        $empleo = Empleo::findOrFail($id);
        $ingresos = $empleo->ingresos;
        return Inertia::render('Empleos/Ingresos', ['empleo' => $empleo, 'ingresos' => $ingresos]);
    }

    /**
     * Mostrar gastos de un ingreso
     */
    public function gastos(string $id)
    {
        $ingreso = Ingreso::with(['obligaciones', 'inversiones'])->findOrFail($id);
        return Inertia::render('Empleos/Gastos', ['ingreso' => $ingreso]);
    }

    /**
     * Guardar un ingreso
     */
    public function storeIngreso(Request $request, string $empleoId)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'monto' => 'required|numeric|min:0',
        ]);

        Ingreso::create([
            'empleo_id' => $empleoId,
            'nombre' => $request->nombre,
            'monto' => $request->monto,
        ]);

        return redirect()->route('empleos.ingresos', $empleoId);
    }

    /**
     * Guardar una obligación
     */
    public function storeObligacion(Request $request, string $ingresoId)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'costo' => 'required|numeric|min:0',
        ]);

        Obligacion::create([
            'ingreso_id' => $ingresoId,
            'nombre' => $request->nombre,
            'costo' => $request->costo,
        ]);

        return redirect()->route('empleos.gastos', $ingresoId);
    }

    /**
     * Guardar una inversión
     */
    public function storeInversion(Request $request, string $ingresoId)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'costo' => 'required|numeric|min:0',
            'beneficio' => 'required|numeric|min:0',
        ]);

        Inversion::create([
            'ingreso_id' => $ingresoId,
            'nombre' => $request->nombre,
            'costo' => $request->costo,
            'beneficio' => $request->beneficio,
        ]);

        return redirect()->route('empleos.gastos', $ingresoId);
    }
}
