import Layout from '../../Layouts/Layout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function EquiposIndex({ equipos }) {
    const [showModal, setShowModal] = useState(false);
    const [editingEquipo, setEditingEquipo] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        codigo: '',
        tipo_equipo: '',
        marca_modelo: '',
        numero_serie_placa: '',
    });

    const tiposEquipo = [
        { value: 'excavadora', label: 'Excavadora' },
        { value: 'cargador_frontal', label: 'Cargador Frontal' },
        { value: 'camion_minero', label: 'Camión Minero' },
        { value: 'retroexcavadora', label: 'Retroexcavadora' },
        { value: 'motoniveladora', label: 'Motoniveladora' },
        { value: 'rodillo_compactador', label: 'Rodillo Compactador' },
        { value: 'tractor_oruga', label: 'Tractor de Oruga' },
        { value: 'camion_volquete', label: 'Camión Volquete' },
        { value: 'perforadora', label: 'Perforadora' },
        { value: 'grua', label: 'Grúa' },
        { value: 'montacargas', label: 'Montacargas' },
        { value: 'generador', label: 'Generador' },
        { value: 'compresor', label: 'Compresor' },
        { value: 'bomba', label: 'Bomba' },
        { value: 'otro', label: 'Otro' },
    ];

    function openCreate() {
        reset();
        setEditingEquipo(null);
        setShowModal(true);
    }

    function openEdit(equipo) {
        setData({
            codigo: equipo.codigo,
            tipo_equipo: equipo.tipo_equipo,
            marca_modelo: equipo.marca_modelo || '',
            numero_serie_placa: equipo.numero_serie_placa || '',
        });
        setEditingEquipo(equipo);
        setShowModal(true);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (editingEquipo) {
            put(`/equipos/${editingEquipo.id}`, {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post('/equipos', {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    }

    function handleDeactivate(id) {
        if (confirm('¿Desactivar este equipo?')) {
            router.delete(`/equipos/${id}`);
        }
    }

    return (
        <Layout>
            <Head title="Equipos" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Gestión de Equipos</h2>
                    <p className="text-gray-400 mt-1">Administra tu flota de maquinaria y vehículos</p>
                </div>
                <button onClick={openCreate} className="btn-primary">➕ Nuevo Equipo</button>
            </div>

            <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-gray-400 text-left border-b border-gray-700/50">
                                <th className="px-4 py-3 font-medium">Código</th>
                                <th className="px-4 py-3 font-medium">Tipo</th>
                                <th className="px-4 py-3 font-medium">Marca / Modelo</th>
                                <th className="px-4 py-3 font-medium">Serie / Placa</th>
                                <th className="px-4 py-3 font-medium">Registros</th>
                                <th className="px-4 py-3 font-medium">Estado</th>
                                <th className="px-4 py-3 font-medium text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/30">
                            {equipos.data.map((equipo) => (
                                <tr key={equipo.id} className="hover:bg-gray-800/30 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-emerald-400">{equipo.codigo}</td>
                                    <td className="px-4 py-3 text-gray-300">{tiposEquipo.find(t => t.value === equipo.tipo_equipo)?.label}</td>
                                    <td className="px-4 py-3 text-gray-300">{equipo.marca_modelo || '—'}</td>
                                    <td className="px-4 py-3 text-gray-400">{equipo.numero_serie_placa || '—'}</td>
                                    <td className="px-4 py-3 text-white font-medium">{equipo.registros_count}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${equipo.activo ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                                            {equipo.activo ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => openEdit(equipo)} className="text-amber-400 hover:text-amber-300 text-xs">Editar</button>
                                            {equipo.activo && (
                                                <button onClick={() => handleDeactivate(equipo.id)} className="text-red-400 hover:text-red-300 text-xs">Desactivar</button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 p-6 w-full max-w-lg mx-4">
                        <h3 className="text-xl font-bold text-white mb-4">
                            {editingEquipo ? 'Editar Equipo' : 'Nuevo Equipo'}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="form-label form-label-required">Código</label>
                                <input type="text" value={data.codigo} onChange={(e) => setData('codigo', e.target.value)} className="form-input" placeholder="Ej: EXC-001" />
                                {errors.codigo && <p className="text-red-400 text-xs mt-1">{errors.codigo}</p>}
                            </div>
                            <div>
                                <label className="form-label form-label-required">Tipo de equipo</label>
                                <select value={data.tipo_equipo} onChange={(e) => setData('tipo_equipo', e.target.value)} className="form-select">
                                    <option value="">Seleccionar...</option>
                                    {tiposEquipo.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                                </select>
                                {errors.tipo_equipo && <p className="text-red-400 text-xs mt-1">{errors.tipo_equipo}</p>}
                            </div>
                            <div>
                                <label className="form-label">Marca / Modelo</label>
                                <input type="text" value={data.marca_modelo} onChange={(e) => setData('marca_modelo', e.target.value)} className="form-input" placeholder="Ej: Komatsu PC350" />
                            </div>
                            <div>
                                <label className="form-label">Nº Serie / Placa</label>
                                <input type="text" value={data.numero_serie_placa} onChange={(e) => setData('numero_serie_placa', e.target.value)} className="form-input" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancelar</button>
                                <button type="submit" disabled={processing} className="btn-primary flex-1 justify-center">{processing ? 'Guardando...' : 'Guardar'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
