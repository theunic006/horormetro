import { Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Layout({ children }) {
    const { flash, auth } = usePage().props;
    const [showFlash, setShowFlash] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const user = auth?.user;
    const esAdmin = user?.es_admin;

    useEffect(() => {
        if (flash?.success || flash?.error) {
            setShowFlash(true);
            const timer = setTimeout(() => setShowFlash(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    const navLinks = [
        { href: '/', label: 'Dashboard', icon: '📊', show: true },
        { href: '/registros', label: 'Registros', icon: '📋', show: true },
        { href: '/registros/create', label: 'Nuevo Registro', icon: '➕', show: true },
        { href: '/equipos', label: 'Equipos', icon: '🚜', show: esAdmin },
        { href: '/usuarios', label: 'Usuarios', icon: '👥', show: esAdmin },
    ].filter(l => l.show);

    function handleLogout() {
        router.post('/logout');
    }

    return (
        <div className="min-h-screen bg-[#0f0f1e]">
            {/* Header */}
            <nav className="bg-[#1a1a2e] border-b border-gray-700/50 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-3">
                            <Link href="/" className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                                    <span className="text-xl">⏱</span>
                                </div>
                                <div>
                                    <h1 className="text-white font-bold text-lg leading-tight">Horómetro</h1>
                                    <p className="text-gray-400 text-xs">Control de Equipos</p>
                                </div>
                            </Link>
                        </div>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                                        window.location.pathname === link.href
                                            ? 'bg-emerald-500/20 text-emerald-400'
                                            : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                                    }`}
                                >
                                    <span>{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* User Menu + Mobile toggle */}
                        <div className="flex items-center gap-3">
                            {/* User Dropdown */}
                            {user && (
                                <div className="relative">
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-300 hover:bg-gray-700/50 hover:text-white transition-all"
                                    >
                                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                            esAdmin ? 'bg-purple-500/20 text-purple-300' : 'bg-emerald-500/20 text-emerald-300'
                                        }`}>
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="hidden sm:block text-left">
                                            <p className="text-sm font-medium leading-tight">{user.name}</p>
                                            <p className="text-xs text-gray-500">{esAdmin ? '🛡 Admin' : '👷 Operador'}</p>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {userMenuOpen && (
                                        <>
                                            <div className="fixed inset-0 z-30" onClick={() => setUserMenuOpen(false)} />
                                            <div className="absolute right-0 mt-2 w-56 bg-[#1a1a2e] rounded-xl border border-gray-700/50 shadow-2xl z-40 overflow-hidden">
                                                <div className="px-4 py-3 border-b border-gray-700/50">
                                                    <p className="text-sm text-white font-medium">{user.name}</p>
                                                    <p className="text-xs text-gray-400">DNI: {user.dni}</p>
                                                    <p className="text-xs text-gray-500">{user.rol_label}</p>
                                                </div>
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                    </svg>
                                                    Cerrar Sesión
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                        {/* Mobile toggle */}
                        <button
                            className="md:hidden text-gray-300 hover:text-white"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {mobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                        </div>
                    </div>

                    {/* Mobile Nav */}
                    {mobileMenuOpen && (
                        <div className="md:hidden pb-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                                        window.location.pathname === link.href
                                            ? 'bg-emerald-500/20 text-emerald-400'
                                            : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                                    }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <span className="mr-2">{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            {/* Flash Messages */}
            {showFlash && (flash?.success || flash?.error) && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                    <div className={`rounded-lg p-4 flex items-center justify-between ${
                        flash.success ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-300' : 'bg-red-500/20 border border-red-500/30 text-red-300'
                    }`}>
                        <span>{flash.success || flash.error}</span>
                        <button onClick={() => setShowFlash(false)} className="ml-4 hover:opacity-70">✕</button>
                    </div>
                </div>
            )}

            {/* Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}
