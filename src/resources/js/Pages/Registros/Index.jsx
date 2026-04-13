import Layout from '../../Layouts/Layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ registros, equipos, filters }) {
    const { auth } = usePage().props;
    const esAdmin = auth?.user?.es_admin;
    const [search, setSearch] = useState(filters.search || '');
    const [equipoId, setEquipoId] = useState(filters.equipo_id || '');
    const [turno, setTurno] = useState(filters.turno || '');
    const [fechaDesde, setFechaDesde] = useState(filters.fecha_desde || '');
    const [fechaHasta, setFechaHasta] = useState(filters.fecha_hasta || '');

    function handleFilter() {
        router.get('/registros', {
            search: search || undefined,
            equipo_id: equipoId || undefined,
            turno: turno || undefined,
            fecha_desde: fechaDesde || undefined,
            fecha_hasta: fechaHasta || undefined,
        }, { preserveState: true });
    }

    function handleClearFilters() {
        setSearch('');
        setEquipoId('');
        setTurno('');
        setFechaDesde('');
        setFechaHasta('');
        router.get('/registros');
    }

    function handleDelete(id) {
        if (confirm('¿Está seguro de eliminar este registro?')) {
            router.delete(`/registros/${id}`);
        }
    }

    function isEditable(createdAt) {
        if (!createdAt) return false;
        const created = new Date(createdAt);
        const now = new Date();
        const diffMs = now - created;
        return diffMs < 5 * 60 * 1000; // 5 minutos en ms
    }

    const estadoColors = {
        operativo: 'bg-emerald-500/20 text-emerald-300',
        falla_mecanica: 'bg-red-500/20 text-red-300',
        falla_electrica: 'bg-orange-500/20 text-orange-300',
        mantenimiento_preventivo: 'bg-blue-500/20 text-blue-300',
        mantenimiento_correctivo: 'bg-purple-500/20 text-purple-300',
        paralizado: 'bg-gray-500/20 text-gray-300',
        en_espera: 'bg-yellow-500/20 text-yellow-300',
    };

    return (
        <Layout>
            <Head title="Registros" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Registros de Horómetro</h2>
                    <p className="text-gray-400 mt-1">{registros.total} registros encontrados</p>
                </div>
                <Link href="/registros/create" className="btn-primary">
                    ➕ Nuevo Registro
                </Link>
            </div>

            {/* Filtros */}
            <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 p-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="form-input"
                        placeholder="🔍 Buscar operador o equipo..."
                        onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
                    />
                    <select value={equipoId} onChange={(e) => setEquipoId(e.target.value)} className="form-select">
                        <option value="">Todos los equipos</option>
                        {equipos.map((eq) => (
                            <option key={eq.id} value={eq.id}>{eq.codigo}</option>
                        ))}
                    </select>
                    <select value={turno} onChange={(e) => setTurno(e.target.value)} className="form-select">
                        <option value="">Todos los turnos</option>
                        <option value="dia">Día</option>
                        <option value="noche">Noche</option>
                    </select>
                    <input type="date" value={fechaDesde} onChange={(e) => setFechaDesde(e.target.value)} className="form-input" placeholder="Desde" />
                    <div className="flex gap-2">
                        <input type="date" value={fechaHasta} onChange={(e) => setFechaHasta(e.target.value)} className="form-input" placeholder="Hasta" />
                    </div>
                </div>
                <div className="flex gap-2 mt-3">
                    <button onClick={handleFilter} className="btn-primary text-sm py-2">Filtrar</button>
                    <button onClick={handleClearFilters} className="btn-secondary text-sm py-2">Limpiar</button>
                </div>
            </div>

            {/* Tabla */}
            <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-gray-400 text-left border-b border-gray-700/50">
                                <th className="px-4 py-3 font-medium">Equipo</th>
                                <th className="px-4 py-3 font-medium">Fecha</th>
                                <th className="px-4 py-3 font-medium">Turno</th>
                                <th className="px-4 py-3 font-medium">Operador</th>
                                <th className="px-4 py-3 font-medium">H. Inicio</th>
                                <th className="px-4 py-3 font-medium">H. Cierre</th>
                                <th className="px-4 py-3 font-medium">H. Operativas</th>
                                <th className="px-4 py-3 font-medium">Estado</th>
                                <th className="px-4 py-3 font-medium text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/30">
                            {registros.data.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-4 py-12 text-center text-gray-500">
                                        No se encontraron registros.
                                        <Link href="/registros/create" className="text-emerald-400 hover:underline ml-1">Crear uno nuevo</Link>
                                    </td>
                                </tr>
                            ) : (
                                registros.data.map((reg) => (
                                    <tr key={reg.id} className="hover:bg-gray-800/30 transition-colors">
                                        <td className="px-4 py-3">
                                            <span className="font-semibold text-emerald-400">{reg.equipo?.codigo}</span>
                                            <p className="text-gray-500 text-xs">{reg.equipo?.marca_modelo}</p>
                                        </td>
                                        <td className="px-4 py-3 text-gray-300">{reg.fecha}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                                                reg.turno === 'dia' ? 'bg-amber-500/20 text-amber-300' : 'bg-indigo-500/20 text-indigo-300'
                                            }`}>
                                                {reg.turno_label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-300">{reg.operador_nombre}</td>
                                        <td className="px-4 py-3 text-gray-300">{reg.horometro_inicio}</td>
                                        <td className="px-4 py-3 text-gray-300">{reg.horometro_cierre}</td>
                                        <td className="px-4 py-3 text-white font-bold">{reg.horas_operativas}h</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                estadoColors[reg.estado_operativo] || 'bg-gray-500/20 text-gray-300'
                                            }`}>
                                                {reg.estado_operativo_label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link href={`/registros/${reg.id}`} className="text-blue-400 hover:text-blue-300 text-xs">
                                                    Ver
                                                </Link>
                                                {(esAdmin || isEditable(reg.created_at)) && (
                                                    <Link href={`/registros/${reg.id}/edit`} className="text-amber-400 hover:text-amber-300 text-xs">
                                                        Editar
                                                    </Link>
                                                )}
                                                {esAdmin && (
                                                    <button onClick={() => handleDelete(reg.id)} className="text-red-400 hover:text-red-300 text-xs">
                                                        Eliminar
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Paginación */}
                {registros.last_page > 1 && (
                    <div className="px-4 py-3 border-t border-gray-700/50 flex items-center justify-between">
                        <span className="text-gray-400 text-sm">
                            Página {registros.current_page} de {registros.last_page}
                        </span>
                        <div className="flex gap-1">
                            {registros.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-3 py-1 rounded text-sm ${
                                        link.active
                                            ? 'bg-emerald-500 text-white'
                                            : link.url
                                            ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                            : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    preserveState
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
