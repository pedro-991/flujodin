import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Gastos({ ingreso }) {
    const [tipoGasto, setTipoGasto] = useState('obligacion');
    
    const formObligacion = useForm({
        nombre: '',
        costo: '',
    });

    const formInversion = useForm({
        nombre: '',
        costo: '',
        beneficio: '',
    });

    const submitObligacion = (e) => {
        e.preventDefault();
        formObligacion.post(route('empleos.storeObligacion', ingreso.id));
    };

    const submitInversion = (e) => {
        e.preventDefault();
        formInversion.post(route('empleos.storeInversion', ingreso.id));
    };

    // Calcular totales
    const totalObligaciones = ingreso.obligaciones.reduce((sum, obligacion) => sum + parseFloat(obligacion.costo), 0);
    const totalInversionesCosto = ingreso.inversiones.reduce((sum, inversion) => sum + parseFloat(inversion.costo), 0);
    const totalInversionesBeneficio = ingreso.inversiones.reduce((sum, inversion) => sum + parseFloat(inversion.beneficio), 0);
    const totalEgreso = totalObligaciones + totalInversionesCosto;
    const saldo = parseFloat(ingreso.monto) - totalEgreso;

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Detalles del Ingreso - {ingreso.nombre}</h2>}
        >
            <Head title={`Detalles - ${ingreso.nombre}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <Link
                            href={route('empleos.ingresos', ingreso.empleo_id)}
                            className="text-blue-500 hover:text-blue-700"
                        >
                            ← Volver a Ingresos
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Resumen del ingreso */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-4">Resumen</h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-gray-600">Ingreso:</p>
                                    <p className="text-2xl font-bold text-green-600">${ingreso.monto}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Egreso Total:</p>
                                    <p className="text-xl font-bold text-red-600">${totalEgreso.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Saldo:</p>
                                    <p className={`text-xl font-bold ${saldo >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        ${saldo.toFixed(2)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Beneficio de Inversiones:</p>
                                    <p className="text-lg font-bold text-blue-600">${totalInversionesBeneficio.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Formulario para agregar gastos */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-4">Agregar Gasto</h3>
                            
                            <div className="mb-4">
                                <div className="flex space-x-4">
                                    <button
                                        type="button"
                                        className={`px-4 py-2 rounded ${tipoGasto === 'obligacion' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                        onClick={() => setTipoGasto('obligacion')}
                                    >
                                        Obligación
                                    </button>
                                    <button
                                        type="button"
                                        className={`px-4 py-2 rounded ${tipoGasto === 'inversion' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                        onClick={() => setTipoGasto('inversion')}
                                    >
                                        Inversión
                                    </button>
                                </div>
                            </div>

                            {tipoGasto === 'obligacion' ? (
                                <form onSubmit={submitObligacion}>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombreObligacion">
                                            Nombre de la Obligación
                                        </label>
                                        <input
                                            id="nombreObligacion"
                                            type="text"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            value={formObligacion.data.nombre}
                                            onChange={(e) => formObligacion.setData('nombre', e.target.value)}
                                        />
                                        {formObligacion.errors.nombre && <p className="text-red-500 text-xs italic">{formObligacion.errors.nombre}</p>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="costoObligacion">
                                            Costo
                                        </label>
                                        <input
                                            id="costoObligacion"
                                            type="number"
                                            step="0.01"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            value={formObligacion.data.costo}
                                            onChange={(e) => formObligacion.setData('costo', e.target.value)}
                                        />
                                        {formObligacion.errors.costo && <p className="text-red-500 text-xs italic">{formObligacion.errors.costo}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                        disabled={formObligacion.processing}
                                    >
                                        {formObligacion.processing ? 'Guardando...' : 'Agregar Obligación'}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={submitInversion}>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombreInversion">
                                            Nombre de la Inversión
                                        </label>
                                        <input
                                            id="nombreInversion"
                                            type="text"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            value={formInversion.data.nombre}
                                            onChange={(e) => formInversion.setData('nombre', e.target.value)}
                                        />
                                        {formInversion.errors.nombre && <p className="text-red-500 text-xs italic">{formInversion.errors.nombre}</p>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="costoInversion">
                                            Costo
                                        </label>
                                        <input
                                            id="costoInversion"
                                            type="number"
                                            step="0.01"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            value={formInversion.data.costo}
                                            onChange={(e) => formInversion.setData('costo', e.target.value)}
                                        />
                                        {formInversion.errors.costo && <p className="text-red-500 text-xs italic">{formInversion.errors.costo}</p>}
                                    </div>

                                    <div className="mb-4">
                                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="beneficioInversion">
                                            Beneficio Esperado
                                        </label>
                                        <input
                                            id="beneficioInversion"
                                            type="number"
                                            step="0.01"
                                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                            value={formInversion.data.beneficio}
                                            onChange={(e) => formInversion.setData('beneficio', e.target.value)}
                                        />
                                        {formInversion.errors.beneficio && <p className="text-red-500 text-xs italic">{formInversion.errors.beneficio}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                        disabled={formInversion.processing}
                                    >
                                        {formInversion.processing ? 'Guardando...' : 'Agregar Inversión'}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Lista de gastos */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-4">Gastos Registrados</h3>
                            
                            <div className="mb-6">
                                <h4 className="font-medium text-red-600 mb-2">Obligaciones (${totalObligaciones.toFixed(2)})</h4>
                                {ingreso.obligaciones.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No hay obligaciones registradas.</p>
                                ) : (
                                    <ul className="space-y-2">
                                        {ingreso.obligaciones.map((obligacion) => (
                                            <li key={obligacion.id} className="flex justify-between items-center border-b pb-2">
                                                <span>{obligacion.nombre}</span>
                                                <span className="font-medium">${obligacion.costo}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <div>
                                <h4 className="font-medium text-purple-600 mb-2">Inversiones (${totalInversionesCosto.toFixed(2)})</h4>
                                {ingreso.inversiones.length === 0 ? (
                                    <p className="text-gray-500 text-sm">No hay inversiones registradas.</p>
                                ) : (
                                    <ul className="space-y-2">
                                        {ingreso.inversiones.map((inversion) => (
                                            <li key={inversion.id} className="border-b pb-2">
                                                <div className="flex justify-between items-center">
                                                    <span>{inversion.nombre}</span>
                                                    <span className="font-medium">${inversion.costo}</span>
                                                </div>
                                                <div className="text-sm text-gray-600">
                                                    Beneficio: ${inversion.beneficio}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}