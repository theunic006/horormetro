import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        dni: '',
        password: '',
        remember: false,
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/login');
    }

    return (
        <div className="min-h-screen bg-[#0f0f1e] flex items-center justify-center px-4">
            <Head title="Iniciar Sesión" />

            <div className="w-full max-w-md">
                {/* Logo / Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                        <span className="text-3xl">⏱</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Horómetro</h1>
                    <p className="text-gray-400 mt-1">Control de Equipos y Maquinaria</p>
                </div>

                {/* Card Login */}
                <div className="bg-[#1a1a2e] rounded-2xl border border-gray-700/50 p-8 shadow-2xl">
                    <h2 className="text-xl font-semibold text-white mb-6 text-center">Iniciar Sesión</h2>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* DNI */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                <span className="flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                                    </svg>
                                    DNI (Documento Nacional de Identidad)
                                </span>
                            </label>
                            <input
                                type="text"
                                value={data.dni}
                                onChange={(e) => setData('dni', e.target.value.replace(/\D/g, '').slice(0, 8))}
                                className="w-full bg-[#16162a] border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-lg tracking-wider"
                                placeholder="12345678"
                                maxLength={8}
                                autoFocus
                                autoComplete="username"
                            />
                            {errors.dni && (
                                <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                                    <span>⚠</span> {errors.dni}
                                </p>
                            )}
                        </div>

                        {/* Contraseña */}
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                <span className="flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    Contraseña
                                </span>
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full bg-[#16162a] border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                placeholder="••••••••"
                                autoComplete="current-password"
                            />
                            {errors.password && (
                                <p className="text-red-400 text-sm mt-2 flex items-center gap-1">
                                    <span>⚠</span> {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Recordarme */}
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="w-4 h-4 rounded border-gray-600 text-emerald-500 focus:ring-emerald-500 bg-[#16162a]"
                            />
                            <label htmlFor="remember" className="ml-2 text-sm text-gray-400">
                                Recordar sesión
                            </label>
                        </div>

                        {/* Botón */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-500/20"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                                    </svg>
                                    Ingresando...
                                </>
                            ) : (
                                <>
                                    Ingresar al Sistema
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Footer */}
                <p className="text-center text-gray-600 text-sm mt-6">
                    Sistema de Control de Horómetros • v1.0
                </p>
            </div>
        </div>
    );
}
