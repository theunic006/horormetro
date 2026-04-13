import Layout from '../../Layouts/Layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Edit({ registro, equipos, areas }) {
    const { data, setData, put, processing, errors } = useForm({
        equipo_id: registro.equipo_id || '',
        area_trabajo_id: registro.area_trabajo_id || '',
        turno: registro.turno || '',
        fecha: registro.fecha || '',
        operador_nombre: registro.operador_nombre || '',
        operador_dni: registro.operador_dni || '',
        supervisor_nombre: registro.supervisor_nombre || '',
        supervisor_codigo: registro.supervisor_codigo || '',
        horometro_inicio: registro.horometro_inicio || '0.0',
        horometro_cierre: registro.horometro_cierre || '0.0',
        horas_standby: registro.horas_standby || '0.0',
        horas_mantenimiento: registro.horas_mantenimiento || '0.0',
        horas_traslado: registro.horas_traslado || '0.0',
        combustible_inicio: registro.combustible_inicio || '0.0',
        combustible_añadido: registro.combustible_añadido || '0.0',
        combustible_cierre: registro.combustible_cierre || '0.0',
        vale_combustible: registro.vale_combustible || '',
        aceite_añadido: registro.aceite_añadido || '0.0',
        estado_operativo: registro.estado_operativo || '',
        proximo_mantenimiento_h: registro.proximo_mantenimiento_h || '',
        observaciones: registro.observaciones || '',
        firma_operador: registro.firma_operador || '',
        firma_supervisor: registro.firma_supervisor || '',
        hora_cierre: registro.hora_cierre || '',
    });

    const [horasOperativas, setHorasOperativas] = useState(0);

    useEffect(() => {
        const inicio = parseFloat(data.horometro_inicio) || 0;
        const cierre = parseFloat(data.horometro_cierre) || 0;
        setHorasOperativas(Math.max(0, cierre - inicio));
    }, [data.horometro_inicio, data.horometro_cierre]);

    function handleSubmit(e) {
        e.preventDefault();
        put(`/registros/${registro.id}`);
    }

    const selectedEquipo = equipos.find(e => e.id == data.equipo_id);

    const tiposEquipo = {
        excavadora: 'Excavadora', cargador_frontal: 'Cargador Frontal',
        camion_minero: 'Camión Minero', retroexcavadora: 'Retroexcavadora',
        motoniveladora: 'Motoniveladora', rodillo_compactador: 'Rodillo Compactador',
        tractor_oruga: 'Tractor de Oruga', camion_volquete: 'Camión Volquete',
        perforadora: 'Perforadora', grua: 'Grúa', montacargas: 'Montacargas',
        generador: 'Generador', compresor: 'Compresor', bomba: 'Bomba', otro: 'Otro',
    };

    return (
        <Layout>
            <Head title={`Editar Registro #${registro.id}`} />

            <div className="mb-6">
                <Link href="/registros" className="text-gray-400 hover:text-white transition-colors text-sm">← Volver</Link>
                <h2 className="text-2xl font-bold text-white mt-2">Editar Registro #{registro.id}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Sección 1 */}
                <div className="form-section">
                    <h3 className="form-section-title">1. IDENTIFICACIÓN DEL EQUIPO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Equipo</label>
                            <select value={data.equipo_id} onChange={(e) => setData('equipo_id', e.target.value)} className="form-select">
                                <option value="">Seleccionar...</option>
                                {equipos.map((eq) => <option key={eq.id} value={eq.id}>{eq.codigo} - {eq.marca_modelo}</option>)}
                            </select>
                            {errors.equipo_id && <p className="text-red-400 text-xs mt-1">{errors.equipo_id}</p>}
                        </div>
                        <div>
                            <label className="form-label">Tipo</label>
                            <input type="text" className="form-input bg-gray-800/50" value={selectedEquipo ? tiposEquipo[selectedEquipo.tipo_equipo] || '' : ''} readOnly />
                        </div>
                        <div>
                            <label className="form-label">Marca/Modelo</label>
                            <input type="text" className="form-input bg-gray-800/50" value={selectedEquipo?.marca_modelo || ''} readOnly />
                        </div>
                        <div>
                            <label className="form-label">Serie/Placa</label>
                            <input type="text" className="form-input bg-gray-800/50" value={selectedEquipo?.numero_serie_placa || ''} readOnly />
                        </div>
                        <div>
                            <label className="form-label form-label-required">Área</label>
                            <select value={data.area_trabajo_id} onChange={(e) => setData('area_trabajo_id', e.target.value)} className="form-select">
                                <option value="">Seleccionar...</option>
                                {areas.map((a) => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                            </select>
                            {errors.area_trabajo_id && <p className="text-red-400 text-xs mt-1">{errors.area_trabajo_id}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Turno</label>
                            <select value={data.turno} onChange={(e) => setData('turno', e.target.value)} className="form-select">
                                <option value="">Seleccionar...</option>
                                <option value="dia">Día</option>
                                <option value="noche">Noche</option>
                            </select>
                            {errors.turno && <p className="text-red-400 text-xs mt-1">{errors.turno}</p>}
                        </div>
                    </div>
                </div>

                {/* Sección 2 */}
                <div className="form-section">
                    <h3 className="form-section-title">2. DATOS DEL REGISTRO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Fecha</label>
                            <input type="date" value={data.fecha} onChange={(e) => setData('fecha', e.target.value)} className="form-input" />
                            {errors.fecha && <p className="text-red-400 text-xs mt-1">{errors.fecha}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Operador</label>
                            <input type="text" value={data.operador_nombre} onChange={(e) => setData('operador_nombre', e.target.value)} className="form-input" />
                            {errors.operador_nombre && <p className="text-red-400 text-xs mt-1">{errors.operador_nombre}</p>}
                        </div>
                        <div>
                            <label className="form-label">DNI</label>
                            <input type="text" value={data.operador_dni} onChange={(e) => setData('operador_dni', e.target.value)} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">Supervisor</label>
                            <input type="text" value={data.supervisor_nombre} onChange={(e) => setData('supervisor_nombre', e.target.value)} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">Código Supervisor</label>
                            <input type="text" value={data.supervisor_codigo} onChange={(e) => setData('supervisor_codigo', e.target.value)} className="form-input" />
                        </div>
                    </div>
                </div>

                {/* Sección 3 */}
                <div className="form-section">
                    <h3 className="form-section-title">3. LECTURA DE HORÓMETRO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Horómetro inicio (h)</label>
                            <input type="number" step="0.1" value={data.horometro_inicio} onChange={(e) => setData('horometro_inicio', e.target.value)} className="form-input" />
                            {errors.horometro_inicio && <p className="text-red-400 text-xs mt-1">{errors.horometro_inicio}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Horómetro cierre (h)</label>
                            <input type="number" step="0.1" value={data.horometro_cierre} onChange={(e) => setData('horometro_cierre', e.target.value)} className="form-input" />
                            {errors.horometro_cierre && <p className="text-red-400 text-xs mt-1">{errors.horometro_cierre}</p>}
                        </div>
                        <div>
                            <label className="form-label">Horas operativas <span className="ml-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">Calculado</span></label>
                            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-3 flex items-center justify-between">
                                <div>
                                    <span className="text-2xl font-bold text-white">{horasOperativas.toFixed(1)}</span>
                                    <span className="text-emerald-400 text-sm ml-2">horas</span>
                                </div>
                                <span className="text-emerald-400 text-2xl">⏱</span>
                            </div>
                        </div>
                        <div>
                            <label className="form-label">Horas stand-by</label>
                            <input type="number" step="0.1" value={data.horas_standby} onChange={(e) => setData('horas_standby', e.target.value)} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">Horas mantenimiento</label>
                            <input type="number" step="0.1" value={data.horas_mantenimiento} onChange={(e) => setData('horas_mantenimiento', e.target.value)} className="form-input" />
                        </div>
                        <div>
                            <label className="form-label">Horas traslado</label>
                            <input type="number" step="0.1" value={data.horas_traslado} onChange={(e) => setData('horas_traslado', e.target.value)} className="form-input" />
                        </div>
                    </div>
                </div>

                {/* Sección 4 */}
                <div className="form-section">
                    <h3 className="form-section-title">4. COMBUSTIBLE Y FLUIDOS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div><label className="form-label">Combustible inicio (gal)</label><input type="number" step="0.1" value={data.combustible_inicio} onChange={(e) => setData('combustible_inicio', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Combustible añadido (gal)</label><input type="number" step="0.1" value={data.combustible_añadido} onChange={(e) => setData('combustible_añadido', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Combustible cierre (gal)</label><input type="number" step="0.1" value={data.combustible_cierre} onChange={(e) => setData('combustible_cierre', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Vale combustible</label><input type="text" value={data.vale_combustible} onChange={(e) => setData('vale_combustible', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Aceite añadido (lts)</label><input type="number" step="0.1" value={data.aceite_añadido} onChange={(e) => setData('aceite_añadido', e.target.value)} className="form-input" /></div>
                    </div>
                </div>

                {/* Sección 5 */}
                <div className="form-section">
                    <h3 className="form-section-title">5. ESTADO Y OBSERVACIONES</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="form-label form-label-required">Estado operativo</label>
                            <select value={data.estado_operativo} onChange={(e) => setData('estado_operativo', e.target.value)} className="form-select">
                                <option value="">Seleccionar...</option>
                                <option value="operativo">✅ Operativo</option>
                                <option value="falla_mecanica">🔴 Falla Mecánica</option>
                                <option value="falla_electrica">🟠 Falla Eléctrica</option>
                                <option value="mantenimiento_preventivo">🔵 Mantenimiento Preventivo</option>
                                <option value="mantenimiento_correctivo">🟣 Mantenimiento Correctivo</option>
                                <option value="paralizado">⚫ Paralizado</option>
                                <option value="en_espera">🟡 En Espera</option>
                            </select>
                            {errors.estado_operativo && <p className="text-red-400 text-xs mt-1">{errors.estado_operativo}</p>}
                        </div>
                        <div>
                            <label className="form-label">Próximo mantenimiento (h)</label>
                            <input type="number" step="0.1" value={data.proximo_mantenimiento_h} onChange={(e) => setData('proximo_mantenimiento_h', e.target.value)} className="form-input" />
                        </div>
                    </div>
                    <div>
                        <label className="form-label">Observaciones</label>
                        <textarea value={data.observaciones} onChange={(e) => setData('observaciones', e.target.value)} className="form-input min-h-[100px] resize-y" rows={4} />
                    </div>
                </div>

                {/* Sección 6 */}
                <div className="form-section">
                    <h3 className="form-section-title">6. FIRMA Y VALIDACIÓN</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div><label className="form-label">Firma operador</label><input type="text" value={data.firma_operador} onChange={(e) => setData('firma_operador', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Firma supervisor</label><input type="text" value={data.firma_supervisor} onChange={(e) => setData('firma_supervisor', e.target.value)} className="form-input" /></div>
                        <div><label className="form-label">Hora de cierre</label><input type="time" value={data.hora_cierre} onChange={(e) => setData('hora_cierre', e.target.value)} className="form-input" /></div>
                    </div>
                </div>

                <div className="flex items-center justify-end gap-4 pt-4">
                    <Link href="/registros" className="btn-secondary">Cancelar</Link>
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? 'Guardando...' : 'Actualizar registro ↗'}
                    </button>
                </div>
            </form>
        </Layout>
    );
}
