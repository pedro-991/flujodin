import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Ingresos({ empleo, ingresos }) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '',
        monto: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('empleos.storeIngreso', empleo.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Ingresos - {empleo.nombre}</h2>}
        >
            <Head title={`Ingresos - ${empleo.nombre}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <Link
                            href={route('empleos.index')}
                            className="text-blue-500 hover:text-blue-700"
                        >
                            ← Volver a Empleos
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Formulario para crear ingreso */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-4">Agregar Nuevo Ingreso</h3>
                            <form onSubmit={submit}>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nombre">
                                        Nombre del Ingreso
                                    </label>
                                    <input
                                        id="nombre"
                                        type="text"
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        value={data.nombre}
                                        onChange={(e) => setData('nombre', e.target.value)}
                                    />
                                    {errors.nombre && <p className="text-red-500 text-xs italic">{errors.nombre}</p>}
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="monto">
                                        Monto
                                    </label>
                                    <input
                                        id="monto"
                                        type="number"
                                        step="0.01"
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        value={data.monto}
                                        onChange={(e) => setData('monto', e.target.value)}
                                    />
                                    {errors.monto && <p className="text-red-500 text-xs italic">{errors.monto}</p>}
                                </div>

                                <div className="flex items-center justify-between">
                                    <button
                                        type="submit"
                                        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                        disabled={processing}
                                    >
                                        {processing ? 'Guardando...' : 'Agregar Ingreso'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Lista de ingresos */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-4">Ingresos Registrados</h3>
                            {ingresos.length === 0 ? (
                                <p className="text-gray-500">No hay ingresos registrados para este empleo.</p>
                            ) : (
                                <div className="space-y-4">
                                    {ingresos.map((ingreso) => (
                                        <div key={ingreso.id} className="border rounded p-4">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <h4 className="font-medium">{ingreso.nombre}</h4>
                                                    <p className="text-gray-600">Monto: ${ingreso.monto}</p>
                                                </div>
                                                <Link
                                                    href={route('empleos.gastos', ingreso.id)}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                >
                                                    Ver Detalle
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}