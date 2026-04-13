import Layout from '../../Layouts/Layout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function UsuariosIndex({ usuarios, equipos }) {
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        dni: '',
        email: '',
        password: '',
        rol: 'operador',
        activo: true,
        equipo_ids: [],
    });

    function openCreate() {
        reset();
        setData({ name: '', dni: '', email: '', password: '', rol: 'operador', activo: true, equipo_ids: [] });
        setEditingUser(null);
        setShowModal(true);
    }

    function openEdit(user) {
        setData({
            name: user.name,
            dni: user.dni,
            email: user.email || '',
            password: '',
            rol: user.rol,
            activo: user.activo,
            equipo_ids: user.equipos ? user.equipos.map(e => e.id) : [],
        });
        setEditingUser(user);
        setShowModal(true);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (editingUser) {
            put(`/usuarios/${editingUser.id}`, {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        } else {
            post('/usuarios', {
                onSuccess: () => { setShowModal(false); reset(); },
            });
        }
    }

    function handleDeactivate(id) {
        if (confirm('¿Desactivar este usuario?')) {
            router.delete(`/usuarios/${id}`);
        }
    }

    function toggleEquipo(equipoId) {
        const current = [...data.equipo_ids];
        const index = current.indexOf(equipoId);
        if (index > -1) {
            current.splice(index, 1);
        } else {
            current.push(equipoId);
        }
        setData('equipo_ids', current);
    }

    return (
        <Layout>
            <Head title="Usuarios" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-white">Gestión de Usuarios</h2>
                    <p className="text-gray-400 mt-1">Administrar operadores y asignar equipos</p>
                </div>
                <button onClick={openCreate} className="btn-primary">👤 Nuevo Usuario</button>
            </div>

            {/* Tabla de usuarios */}
            <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-gray-400 text-left border-b border-gray-700/50">
                                <th className="px-4 py-3 font-medium">Nombre</th>
                                <th className="px-4 py-3 font-medium">DNI</th>
                                <th className="px-4 py-3 font-medium">Rol</th>
                                <th className="px-4 py-3 font-medium">Equipos Asignados</th>
                                <th className="px-4 py-3 font-medium">Estado</th>
                                <th className="px-4 py-3 font-medium text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/30">
                            {usuarios.data.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-800/30 transition-colors">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                                                user.rol === 'admin' ? 'bg-purple-500/20 text-purple-300' : 'bg-emerald-500/20 text-emerald-300'
                                            }`}>
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-white font-medium">{user.name}</p>
                                                <p className="text-gray-500 text-xs">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-gray-300 font-mono">{user.dni}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            user.rol === 'admin' ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'
                                        }`}>
                                            {user.rol === 'admin' ? '🛡 Administrador' : '👷 Operador'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {user.equipos && user.equipos.length > 0 ? (
                                            <div className="flex flex-wrap gap-1">
                                                {user.equipos.map((eq) => (
                                                    <span key={eq.id} className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-xs font-medium">
                                                        {eq.codigo}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <span className="text-gray-600 text-xs">
                                                {user.rol === 'admin' ? 'Acceso total' : 'Sin equipos'}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            user.activo ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                                        }`}>
                                            {user.activo ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => openEdit(user)} className="text-amber-400 hover:text-amber-300 text-xs">Editar</button>
                                            {user.activo && (
                                                <button onClick={() => handleDeactivate(user.id)} className="text-red-400 hover:text-red-300 text-xs">Desactivar</button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Paginación */}
                {usuarios.last_page > 1 && (
                    <div className="px-4 py-3 border-t border-gray-700/50 flex items-center justify-between">
                        <span className="text-gray-400 text-sm">
                            Página {usuarios.current_page} de {usuarios.last_page}
                        </span>
                        <div className="flex gap-1">
                            {usuarios.links.map((link, i) => (
                                <a
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-3 py-1 rounded text-sm ${
                                        link.active ? 'bg-emerald-500 text-white' :
                                        link.url ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' :
                                        'bg-gray-800 text-gray-600 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Modal Crear/Editar */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 overflow-y-auto py-8">
                    <div className="bg-[#1a1a2e] rounded-xl border border-gray-700/50 p-6 w-full max-w-2xl mx-4">
                        <h3 className="text-xl font-bold text-white mb-4">
                            {editingUser ? `Editar Usuario: ${editingUser.name}` : 'Nuevo Usuario'}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="form-label form-label-required">Nombre completo</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="form-input"
                                        placeholder="Juan Pérez García"
                                    />
                                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="form-label form-label-required">DNI</label>
                                    <input
                                        type="text"
                                        value={data.dni}
                                        onChange={(e) => setData('dni', e.target.value.replace(/\D/g, '').slice(0, 8))}
                                        className="form-input font-mono"
                                        placeholder="12345678"
                                        maxLength={8}
                                    />
                                    {errors.dni && <p className="text-red-400 text-xs mt-1">{errors.dni}</p>}
                                </div>
                                <div>
                                    <label className="form-label">Correo electrónico</label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="form-input"
                                        placeholder="opcional@correo.com"
                                    />
                                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className="form-label form-label-required">
                                        {editingUser ? 'Nueva contraseña (dejar vacío para no cambiar)' : 'Contraseña'}
                                    </label>
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="form-input"
                                        placeholder="••••••••"
                                    />
                                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                                </div>
                                <div>
                                    <label className="form-label form-label-required">Rol</label>
                                    <select
                                        value={data.rol}
                                        onChange={(e) => setData('rol', e.target.value)}
                                        className="form-select"
                                    >
                                        <option value="operador">👷 Operador</option>
                                        <option value="admin">🛡 Administrador</option>
                                    </select>
                                </div>
                                {editingUser && (
                                    <div className="flex items-center gap-3 pt-6">
                                        <input
                                            type="checkbox"
                                            id="activo"
                                            checked={data.activo}
                                            onChange={(e) => setData('activo', e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500 bg-[#16162a]"
                                        />
                                        <label htmlFor="activo" className="text-sm text-gray-300">
                                            Usuario activo
                                        </label>
                                    </div>
                                )}
                            </div>

                            {/* Asignación de equipos */}
                            {data.rol === 'operador' && (
                                <div>
                                    <label className="form-label">Equipos asignados</label>
                                    <p className="text-gray-500 text-xs mb-2">
                                        Seleccione los equipos que este operador puede registrar
                                    </p>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto bg-[#16162a] rounded-lg p-3 border border-gray-700/50">
                                        {equipos.map((eq) => (
                                            <label
                                                key={eq.id}
                                                className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-all text-sm ${
                                                    data.equipo_ids.includes(eq.id)
                                                        ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300'
                                                        : 'hover:bg-gray-700/30 text-gray-400 border border-transparent'
                                                }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={data.equipo_ids.includes(eq.id)}
                                                    onChange={() => toggleEquipo(eq.id)}
                                                    className="w-3.5 h-3.5 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500 bg-[#16162a]"
                                                />
                                                <div>
                                                    <span className="font-medium">{eq.codigo}</span>
                                                    <span className="text-xs text-gray-500 ml-1">{eq.marca_modelo}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                    {data.equipo_ids.length > 0 && (
                                        <p className="text-emerald-400 text-xs mt-1">
                                            {data.equipo_ids.length} equipo(s) seleccionado(s)
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                                    Cancelar
                                </button>
                                <button type="submit" disabled={processing} className="btn-primary flex-1 justify-center">
                                    {processing ? 'Guardando...' : 'Guardar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
}
