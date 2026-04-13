import Layout from '../Layouts/Layout';
import { Link, Head } from '@inertiajs/react';

export default function Dashboard({ stats, ultimosRegistros, horasPorEquipo, porEstado }) {
    const statCards = [
        { label: 'Registros Totales', value: stats.totalRegistros, icon: '📋', color: 'from-blue-500 to-blue-600' },
        { label: 'Equipos Activos', value: stats.totalEquipos, icon: '🚜', color: 'from-emerald-500 to-emerald-600' },
        { label: 'Horas Operativas', value: `${stats.horasOperativas}h`, icon: '⏱', color: 'from-amber-500 to-amber-600' },
        { label: 'Combustible (gal)', value: stats.totalCombustible, icon: '⛽', color: 'from-red-500 to-red-600' },
        { label: 'Horas Stand-by', value: `${stats.horasStandby}h`, icon: '⏸', color: 'from-gray-500 to-gray-600' },
        { label: 'Horas Mantenim.', value: `${stats.horasMantenimiento}h`, icon: '🔧', color: 'from-purple-500 to-purple-600' },
    ];

    const estadoColors = {
        operativo: 'bg-emerald-500',
        falla_mecanica: 'bg-red-500',
        falla_electrica: 'bg-orange-500',
        mantenimiento_preventivo: 'bg-blue-500',
        mantenimiento_correctivo: 'bg-purple-500',
        paralizado: 'bg-gray-500',
        en_espera: 'bg-yellow-500',
    };

    const estadoLabels = {
        operativo: 'Operativo',
        falla_mecanica: 'Falla Mecánica',
        falla_electrica: 'Falla Eléctrica',
        mantenimiento_preventivo: 'Mant. Preventivo',
        mantenimiento_correctivo: 'Mant. Correctivo',
        paralizado: 'Paralizado',
        en_espera: 'En Espera',
    };

    return (
        <Layout>
            <Head title="Dashboard" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Dashboard</h2>
                <p className="text-gray-400 mt-1">Resumen general del sistema de horómetros</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {statCards.map((card, i) => (
                    <div key={i} className="bg-[#1a1a2e] rounded-xl p-6 border border-gray-700/50">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-2xl">{card.icon}</span>
                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${card.color}`}></div>
                        </div>
                        <p className="text-3xl font-bold text-white">{card.value}</p>
                        <p className="text-sm text-gray-400 mt-1">{card.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Últimos Registros */}
                <div className="lg:col-span-2 bg-[#1a1a2e] rounded-xl border border-gray-700/50 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-700/50 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-white">Últimos Registros</h3>
                        <Link href="/registros" className="text-emerald-400 text-sm hover:underline">
                            Ver todos →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-gray-400 text-left">
                                    <th className="px-6 py-3 font-medium">Equipo</th>
                                    <th className="px-6 py-3 font-medium">Fecha</th>
                                    <th className="px-6 py-3 font-medium">Horas Op.</th>
                                    <th className="px-6 py-3 font-medium">Estado</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700/30">
                                {ultimosRegistros.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                            No hay registros aún. <Link href="/registros/create" className="text-emerald-400 hover:underline">Crear el primero</Link>
                                        </td>
                                    </tr>
                                ) : (
                                    ultimosRegistros.map((reg) => (
                                        <tr key={reg.id} className="hover:bg-gray-800/30 transition-colors">
                                            <td className="px-6 py-3">
                                                <Link href={`/registros/${reg.id}`} className="text-emerald-400 hover:underline font-medium">
                                                    {reg.equipo?.codigo}
                                                </Link>
                                                <p className="text-gray-500 text-xs">{reg.equipo?.marca_modelo}</p>
                                            </td>
                                            <td className="px-6 py-3 text-gray-300">{reg.fecha}</td>
                                            <td className="px-6 py-3 text-white font-semibold">{reg.horas_operativas}h</td>
                                            <td className="px-6 py-3">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                                                    reg.estado_operativo === 'operativo' ? 'bg-emerald-500/20 text-emerald-300' :
                                                    reg.estado_operativo.includes('falla') ? 'bg-red-500/20 text-red-300' :
                                                    'bg-yellow-500/20 text-yellow-300'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${estadoColors[reg.estado_operativo] || 'bg-gray-500'}`}></span>
                                                    {reg.estado_operativo_label}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar: Estado + Top Equipos */}
                <div className="space-y-6">
                    {/* Por Estado */}
                    <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Por Estado</h3>
                        {porEstado.length === 0 ? (
                            <p className="text-gray-500 text-sm">Sin datos</p>
                        ) : (
                            <div className="space-y-3">
                                {porEstado.map((item, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-3 h-3 rounded-full ${estadoColors[item.estado_operativo] || 'bg-gray-500'}`}></span>
                                            <span className="text-sm text-gray-300">{estadoLabels[item.estado_operativo] || item.estado_operativo}</span>
                                        </div>
                                        <span className="text-white font-semibold">{item.total}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Top Equipos por Horas */}
                    <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Top Equipos (Horas)</h3>
                        {horasPorEquipo.length === 0 ? (
                            <p className="text-gray-500 text-sm">Sin datos</p>
                        ) : (
                            <div className="space-y-3">
                                {horasPorEquipo.map((item, i) => {
                                    const maxHoras = horasPorEquipo[0]?.total_horas || 1;
                                    const pct = (item.total_horas / maxHoras) * 100;
                                    return (
                                        <div key={i}>
                                            <div className="flex items-center justify-between text-sm mb-1">
                                                <span className="text-gray-300">{item.equipo?.codigo}</span>
                                                <span className="text-white font-semibold">{parseFloat(item.total_horas).toFixed(1)}h</span>
                                            </div>
                                            <div className="w-full bg-gray-700/50 rounded-full h-2">
                                                <div className="bg-emerald-500 h-2 rounded-full transition-all" style={{ width: `${pct}%` }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
