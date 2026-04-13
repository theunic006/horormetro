import Layout from '../../Layouts/Layout';
import { Head, useForm, Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Create({ equipos, areas }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const { data, setData, post, processing, errors, reset } = useForm({
        equipo_id: '',
        area_trabajo_id: '',
        turno: '',
        fecha: new Date().toISOString().split('T')[0],
        operador_nombre: user?.name || '',
        operador_dni: user?.dni || '',
        supervisor_nombre: '',
        supervisor_codigo: '',
        horometro_inicio: '0.0',
        horometro_cierre: '0.0',
        horas_standby: '0.0',
        horas_mantenimiento: '0.0',
        horas_traslado: '0.0',
        combustible_inicio: '0.0',
        combustible_añadido: '0.0',
        combustible_cierre: '0.0',
        vale_combustible: '',
        aceite_añadido: '0.0',
        estado_operativo: '',
        proximo_mantenimiento_h: '',
        observaciones: '',
        firma_operador: '',
        firma_supervisor: '',
        hora_cierre: '',
    });

    const [horasOperativas, setHorasOperativas] = useState(0);

    useEffect(() => {
        const inicio = parseFloat(data.horometro_inicio) || 0;
        const cierre = parseFloat(data.horometro_cierre) || 0;
        setHorasOperativas(Math.max(0, cierre - inicio));
    }, [data.horometro_inicio, data.horometro_cierre]);

    function handleSubmit(e) {
        e.preventDefault();
        post('/registros');
    }

    function handleReset() {
        reset();
    }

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

    const selectedEquipo = equipos.find(e => e.id == data.equipo_id);

    return (
        <Layout>
            <Head title="Nuevo Registro" />

            <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <Link href="/registros" className="text-gray-400 hover:text-white transition-colors">
                        ← Volver
                    </Link>
                </div>
                <h2 className="text-2xl font-bold text-white">Nuevo Registro de Horómetro</h2>
                <p className="text-gray-400 mt-1">Complete todos los campos obligatorios (*) del formulario</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 1: IDENTIFICACIÓN DEL EQUIPO */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">1. IDENTIFICACIÓN DEL EQUIPO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Código / Nº de equipo</label>
                            <select
                                value={data.equipo_id}
                                onChange={(e) => setData('equipo_id', e.target.value)}
                                className="form-select"
                            >
                                <option value="">Seleccionar equipo...</option>
                                {equipos.map((eq) => (
                                    <option key={eq.id} value={eq.id}>{eq.codigo} - {eq.marca_modelo}</option>
                                ))}
                            </select>
                            {errors.equipo_id && <p className="text-red-400 text-xs mt-1">{errors.equipo_id}</p>}
                        </div>
                        <div>
                            <label className="form-label">Tipo de equipo</label>
                            <input
                                type="text"
                                className="form-input bg-gray-800/50"
                                value={selectedEquipo ? tiposEquipo.find(t => t.value === selectedEquipo.tipo_equipo)?.label || '' : ''}
                                readOnly
                                placeholder="Se completa al seleccionar equipo"
                            />
                        </div>
                        <div>
                            <label className="form-label">Marca / Modelo</label>
                            <input
                                type="text"
                                className="form-input bg-gray-800/50"
                                value={selectedEquipo?.marca_modelo || ''}
                                readOnly
                                placeholder="Se completa al seleccionar equipo"
                            />
                        </div>
                        <div>
                            <label className="form-label">Nº de serie / Placa</label>
                            <input
                                type="text"
                                className="form-input bg-gray-800/50"
                                value={selectedEquipo?.numero_serie_placa || ''}
                                readOnly
                                placeholder="Se completa al seleccionar equipo"
                            />
                        </div>
                        <div>
                            <label className="form-label form-label-required">Área / Frente de trabajo</label>
                            <select
                                value={data.area_trabajo_id}
                                onChange={(e) => setData('area_trabajo_id', e.target.value)}
                                className="form-select"
                            >
                                <option value="">Seleccionar...</option>
                                {areas.map((area) => (
                                    <option key={area.id} value={area.id}>{area.nombre}</option>
                                ))}
                            </select>
                            {errors.area_trabajo_id && <p className="text-red-400 text-xs mt-1">{errors.area_trabajo_id}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Turno</label>
                            <select
                                value={data.turno}
                                onChange={(e) => setData('turno', e.target.value)}
                                className="form-select"
                            >
                                <option value="">Seleccionar...</option>
                                <option value="dia">Día</option>
                                <option value="noche">Noche</option>
                            </select>
                            {errors.turno && <p className="text-red-400 text-xs mt-1">{errors.turno}</p>}
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 2: DATOS DEL REGISTRO */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">2. DATOS DEL REGISTRO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Fecha</label>
                            <input
                                type="date"
                                value={data.fecha}
                                onChange={(e) => setData('fecha', e.target.value)}
                                className="form-input"
                            />
                            {errors.fecha && <p className="text-red-400 text-xs mt-1">{errors.fecha}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Operador responsable</label>
                            <input
                                type="text"
                                value={data.operador_nombre}
                                onChange={(e) => setData('operador_nombre', e.target.value)}
                                className="form-input"
                                placeholder="Nombre completo"
                            />
                            {errors.operador_nombre && <p className="text-red-400 text-xs mt-1">{errors.operador_nombre}</p>}
                        </div>
                        <div>
                            <label className="form-label">DNI / Código operador</label>
                            <input
                                type="text"
                                value={data.operador_dni}
                                onChange={(e) => setData('operador_dni', e.target.value)}
                                className="form-input"
                                placeholder="DNI o código interno"
                            />
                        </div>
                        <div>
                            <label className="form-label">Supervisor de guardia</label>
                            <input
                                type="text"
                                value={data.supervisor_nombre}
                                onChange={(e) => setData('supervisor_nombre', e.target.value)}
                                className="form-input"
                                placeholder="Nombre del supervisor"
                            />
                        </div>
                        <div>
                            <label className="form-label">Código supervisor</label>
                            <input
                                type="text"
                                value={data.supervisor_codigo}
                                onChange={(e) => setData('supervisor_codigo', e.target.value)}
                                className="form-input"
                                placeholder="Código interno"
                            />
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 3: LECTURA DE HORÓMETRO */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">3. LECTURA DE HORÓMETRO</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label form-label-required">Horómetro inicio (h)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.horometro_inicio}
                                onChange={(e) => setData('horometro_inicio', e.target.value)}
                                className="form-input"
                                placeholder="0000.0"
                            />
                            {errors.horometro_inicio && <p className="text-red-400 text-xs mt-1">{errors.horometro_inicio}</p>}
                        </div>
                        <div>
                            <label className="form-label form-label-required">Horómetro cierre (h)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.horometro_cierre}
                                onChange={(e) => setData('horometro_cierre', e.target.value)}
                                className="form-input"
                                placeholder="0000.0"
                            />
                            {errors.horometro_cierre && <p className="text-red-400 text-xs mt-1">{errors.horometro_cierre}</p>}
                        </div>
                        <div>
                            <label className="form-label">
                                Horas operativas
                                <span className="ml-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">Calculado</span>
                            </label>
                            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-3 flex items-center justify-between">
                                <div>
                                    <span className="text-2xl font-bold text-white">{horasOperativas.toFixed(1)}</span>
                                    <span className="text-emerald-400 text-sm ml-2">horas trabajadas</span>
                                </div>
                                <span className="text-emerald-400 text-2xl">⏱</span>
                            </div>
                        </div>
                        <div>
                            <label className="form-label">Horas en espera / stand-by</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.horas_standby}
                                onChange={(e) => setData('horas_standby', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                        <div>
                            <label className="form-label">Horas en mantenimiento</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.horas_mantenimiento}
                                onChange={(e) => setData('horas_mantenimiento', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                        <div>
                            <label className="form-label">Horas en traslado</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.horas_traslado}
                                onChange={(e) => setData('horas_traslado', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 4: COMBUSTIBLE Y FLUIDOS */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">4. COMBUSTIBLE Y FLUIDOS</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label">Combustible inicio (gal)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.combustible_inicio}
                                onChange={(e) => setData('combustible_inicio', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                        <div>
                            <label className="form-label">Combustible añadido (gal)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.combustible_añadido}
                                onChange={(e) => setData('combustible_añadido', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                        <div>
                            <label className="form-label">Combustible cierre (gal)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.combustible_cierre}
                                onChange={(e) => setData('combustible_cierre', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                        <div>
                            <label className="form-label">Nº vale de combustible</label>
                            <input
                                type="text"
                                value={data.vale_combustible}
                                onChange={(e) => setData('vale_combustible', e.target.value)}
                                className="form-input"
                                placeholder="Nº de vale o ticket"
                            />
                        </div>
                        <div>
                            <label className="form-label">Aceite añadido (lts)</label>
                            <input
                                type="number"
                                step="0.1"
                                value={data.aceite_añadido}
                                onChange={(e) => setData('aceite_añadido', e.target.value)}
                                className="form-input"
                                placeholder="0.0"
                            />
                        </div>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 5: ESTADO DEL EQUIPO Y OBSERVACIONES */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">5. ESTADO DEL EQUIPO Y OBSERVACIONES</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="form-label form-label-required">Estado operativo</label>
                            <select
                                value={data.estado_operativo}
                                onChange={(e) => setData('estado_operativo', e.target.value)}
                                className="form-select"
                            >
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
                            <input
                                type="number"
                                step="0.1"
                                value={data.proximo_mantenimiento_h}
                                onChange={(e) => setData('proximo_mantenimiento_h', e.target.value)}
                                className="form-input"
                                placeholder="Ej: 5000"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="form-label">Observaciones / novedades del turno</label>
                        <textarea
                            value={data.observaciones}
                            onChange={(e) => setData('observaciones', e.target.value)}
                            className="form-input min-h-[100px] resize-y"
                            placeholder="Describir fallas, incidentes, trabajos realizados, condiciones del equipo u otras novedades relevantes..."
                            rows={4}
                        />
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════ */}
                {/* SECCIÓN 6: FIRMA Y VALIDACIÓN */}
                {/* ═══════════════════════════════════════════════════ */}
                <div className="form-section">
                    <h3 className="form-section-title">6. FIRMA Y VALIDACIÓN</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="form-label">Firma operador</label>
                            <input
                                type="text"
                                value={data.firma_operador}
                                onChange={(e) => setData('firma_operador', e.target.value)}
                                className="form-input"
                                placeholder="Nombre completo"
                            />
                        </div>
                        <div>
                            <label className="form-label">Firma supervisor</label>
                            <input
                                type="text"
                                value={data.firma_supervisor}
                                onChange={(e) => setData('firma_supervisor', e.target.value)}
                                className="form-input"
                                placeholder="Nombre completo"
                            />
                        </div>
                        <div>
                            <label className="form-label">Hora de cierre de registro</label>
                            <input
                                type="time"
                                value={data.hora_cierre}
                                onChange={(e) => setData('hora_cierre', e.target.value)}
                                className="form-input"
                            />
                        </div>
                    </div>
                </div>

                {/* Botones */}
                <div className="flex items-center justify-end gap-4 pt-4">
                    <button type="button" onClick={handleReset} className="btn-secondary">
                        Limpiar
                    </button>
                    <button type="submit" disabled={processing} className="btn-primary">
                        {processing ? (
                            <>
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                                Guardando...
                            </>
                        ) : (
                            <>Guardar registro ↗</>
                        )}
                    </button>
                </div>
            </form>
        </Layout>
    );
}
