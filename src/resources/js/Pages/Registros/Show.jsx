import Layout from '../../Layouts/Layout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ registro }) {
    const sections = [
        {
            title: '1. IDENTIFICACIÓN DEL EQUIPO',
            fields: [
                { label: 'Código', value: registro.equipo?.codigo },
                { label: 'Tipo de equipo', value: registro.equipo?.tipo_equipo_label },
                { label: 'Marca / Modelo', value: registro.equipo?.marca_modelo },
                { label: 'Nº Serie / Placa', value: registro.equipo?.numero_serie_placa },
                { label: 'Área de trabajo', value: registro.area_trabajo?.nombre },
                { label: 'Turno', value: registro.turno_label },
            ],
        },
        {
            title: '2. DATOS DEL REGISTRO',
            fields: [
                { label: 'Fecha', value: registro.fecha },
                { label: 'Operador', value: registro.operador_nombre },
                { label: 'DNI Operador', value: registro.operador_dni },
                { label: 'Supervisor', value: registro.supervisor_nombre },
                { label: 'Código Supervisor', value: registro.supervisor_codigo },
            ],
        },
        {
            title: '3. LECTURA DE HORÓMETRO',
            fields: [
                { label: 'Horómetro inicio', value: `${registro.horometro_inicio} h` },
                { label: 'Horómetro cierre', value: `${registro.horometro_cierre} h` },
                { label: 'Horas operativas', value: `${registro.horas_operativas} h`, highlight: true },
                { label: 'Horas stand-by', value: `${registro.horas_standby} h` },
                { label: 'Horas mantenimiento', value: `${registro.horas_mantenimiento} h` },
                { label: 'Horas traslado', value: `${registro.horas_traslado} h` },
            ],
        },
        {
            title: '4. COMBUSTIBLE Y FLUIDOS',
            fields: [
                { label: 'Combustible inicio', value: `${registro.combustible_inicio} gal` },
                { label: 'Combustible añadido', value: `${registro.combustible_añadido} gal` },
                { label: 'Combustible cierre', value: `${registro.combustible_cierre} gal` },
                { label: 'Vale combustible', value: registro.vale_combustible },
                { label: 'Aceite añadido', value: `${registro.aceite_añadido} lts` },
            ],
        },
        {
            title: '5. ESTADO Y OBSERVACIONES',
            fields: [
                { label: 'Estado operativo', value: registro.estado_operativo_label },
                { label: 'Próximo mantenimiento', value: registro.proximo_mantenimiento_h ? `${registro.proximo_mantenimiento_h} h` : '—' },
                { label: 'Observaciones', value: registro.observaciones || '—', full: true },
            ],
        },
        {
            title: '6. FIRMA Y VALIDACIÓN',
            fields: [
                { label: 'Firma operador', value: registro.firma_operador },
                { label: 'Firma supervisor', value: registro.firma_supervisor },
                { label: 'Hora de cierre', value: registro.hora_cierre },
            ],
        },
    ];

    return (
        <Layout>
            <Head title={`Registro #${registro.id}`} />

            <div className="mb-6">
                <Link href="/registros" className="text-gray-400 hover:text-white transition-colors text-sm">← Volver al listado</Link>
                <div className="flex items-center justify-between mt-2">
                    <h2 className="text-2xl font-bold text-white">
                        Registro #{registro.id} — {registro.equipo?.codigo}
                    </h2>
                    <Link href={`/registros/${registro.id}/edit`} className="btn-primary text-sm">
                        ✏️ Editar
                    </Link>
                </div>
            </div>

            <div className="space-y-6">
                {sections.map((section, i) => (
                    <div key={i} className="form-section">
                        <h3 className="form-section-title">{section.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {section.fields.map((field, j) => (
                                <div key={j} className={field.full ? 'md:col-span-3' : ''}>
                                    <span className="text-gray-400 text-sm">{field.label}</span>
                                    <p className={`mt-1 ${
                                        field.highlight ? 'text-emerald-400 text-xl font-bold' : 'text-white font-medium'
                                    }`}>
                                        {field.value || '—'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    );
}
