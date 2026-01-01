import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { BookOpen, LogIn, LayoutDashboard, UserPlus, Menu, X, ChevronDown, User, LogOut, Settings } from 'lucide-react';

interface NavbarProps {
    auth: {
        user?: {
            name: string;
            email?: string;
        };
    };
}

export default function Navbar({ auth }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Efek Scroll Navbar
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = () => {
            if (isProfileOpen) setIsProfileOpen(false);
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isProfileOpen]);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
                isScrolled
                    ? 'bg-white/90 backdrop-blur-lg shadow-sm border-gray-100 py-3'
                    : 'bg-white/80 backdrop-blur-md border-transparent py-5'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-10">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform duration-300">
                            <BookOpen className="text-white w-5 h-5" strokeWidth={2.5} />
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-xl font-bold tracking-tight leading-none ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                                Cerdas<span className="text-blue-600">Digital</span>
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {auth.user ? (
                            <div className="relative flex items-center gap-4">
                                {/* Dashboard Link */}
                                <Link
                                    href={route('dashboard')}
                                    className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    Dashboard
                                </Link>

                                {/* Profile Dropdown */}
                                <div className="relative" onClick={(e) => e.stopPropagation()}>
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center gap-3 pl-4 pr-2 py-1.5 rounded-full border border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200"
                                    >
                                        <div className="text-right hidden lg:block">
                                            <p className="text-xs font-bold text-slate-700 leading-none">{auth.user.name.split(' ')[0]}</p>
                                            <p className="text-[10px] text-slate-500 mt-1">Student</p>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs overflow-hidden border border-white shadow-sm">
                                            {auth.user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in-down origin-top-right">
                                            <div className="px-4 py-3 border-b border-gray-50">
                                                <p className="text-sm font-semibold text-slate-800">Akun Saya</p>
                                                <p className="text-xs text-slate-500 truncate">{auth.user.email}</p>
                                            </div>
                                            <Link href={route('profile.edit')} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">
                                                <User className="w-4 h-4" /> Profil
                                            </Link>
                                            <Link href={route('settings')} className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">
                                                <Settings className="w-4 h-4" /> Pengaturan
                                            </Link>
                                            <div className="border-t border-gray-100 my-1"></div>
                                            <Link href={route('logout')} method="post" as="button" className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                                <LogOut className="w-4 h-4" /> Keluar
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors px-3 py-2"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-bold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700 group shadow-lg shadow-blue-500/30"
                                >
                                    <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                                    <span className="relative flex items-center gap-2">
                                        <UserPlus className="w-4 h-4" />
                                        Daftar Sekarang
                                    </span>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        {auth.user ? (
                            <>
                                <div className="flex items-center gap-3 px-4 py-3 mb-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                                        {auth.user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">{auth.user.name}</p>
                                        <p className="text-xs text-slate-500">Student</p>
                                    </div>
                                </div>
                                <Link href={route('dashboard')} className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg">
                                    Dashboard
                                </Link>
                                <Link href={route('profile.edit')} className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg">
                                    Profil
                                </Link>
                                <Link href={route('logout')} method="post" as="button" className="w-full text-left mt-4 px-4 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2">
                                    <LogOut className="w-4 h-4" /> Keluar
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href={route('login')} className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg">
                                    Masuk
                                </Link>
                                <Link href={route('register')} className="block mt-2 w-full text-center px-4 py-3 text-base font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/30">
                                    Daftar Sekarang
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}