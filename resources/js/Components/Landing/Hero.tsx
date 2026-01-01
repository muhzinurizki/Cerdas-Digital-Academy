import {
    PlayCircle,
    ShieldCheck,
    Users,
    ArrowRight,
    BookOpen,
    CheckCircle,
    Star,
} from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-white pt-20 pb-32 lg:pt-32 lg:pb-40">
            {/* Background Decoration (Premium Feel) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 pointer-events-none"></div>
            <div className="absolute top-20 right-0 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-white/60 backdrop-blur-sm shadow-sm text-blue-700 text-sm font-bold tracking-wide mb-8 animate-fade-in-up">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                            </span>
                            Batch Pendaftaran Januari 2026 Dibuka
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.15] tracking-tight">
                            Kuasai Keahlian Digital <br />
                            <span className="relative inline-block">
                                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                                    Masa Depan
                                </span>
                                <svg
                                    className="absolute bottom-1 left-0 w-full h-3 text-yellow-300/50 -z-10"
                                    viewBox="0 0 100 10"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 5 Q 50 10 100 5"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="none"
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Bergabunglah dengan ekosistem belajar modern. Akses
                            kurikulum standar industri, dibimbing praktisi top,
                            dan bangun portofolio yang{" "}
                            <span className="text-slate-900 font-semibold">
                                siap kerja.
                            </span>
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-12">
                            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-slate-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 hover:-translate-y-0.5 w-full sm:w-auto">
                                Mulai Belajar Sekarang
                                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </button>

                            <button className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-700 transition-all duration-200 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 w-full sm:w-auto">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-blue-600 mr-3 group-hover:bg-blue-100 transition-colors">
                                    <PlayCircle className="w-5 h-5 fill-current" />
                                </div>
                                Lihat Demo Kelas
                            </button>
                        </div>

                        {/* Social Proof (Trusted By) */}
                        <div className="hidden lg:block">
                            <p className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">
                                Dipercaya oleh tim di:
                            </p>
                            <div className="flex items-center gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                {/* Placeholder Logos using Text for simplicity, usually SVGs */}
                                <span className="text-xl font-bold text-slate-700 font-serif">
                                    Google
                                </span>
                                <span className="text-xl font-bold text-slate-700 font-mono">
                                    Tokopedia
                                </span>
                                <span className="text-xl font-bold text-slate-700 font-sans">
                                    Gojek
                                </span>
                                <span className="text-xl font-bold text-slate-700 font-black">
                                    Traveloka
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content (Visual/Dashboard Mockup) */}
                    <div className="relative lg:h-[600px] flex items-center justify-center">
                        {/* Main Mockup Card */}
                        <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-700 ease-out z-10">
                            {/* Image Header */}
                            <div className="h-48 bg-slate-200 rounded-xl overflow-hidden relative">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Student Learning"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold text-slate-800 shadow-sm">
                                    Sedang Belajar: UI/UX Design
                                </div>
                            </div>
                            {/* Content Body */}
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map((i) => (
                                            <div
                                                key={i}
                                                className="w-8 h-8 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-xs text-slate-600 font-bold"
                                            >
                                                {String.fromCharCode(64 + i)}
                                            </div>
                                        ))}
                                        <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-50 flex items-center justify-center text-xs text-blue-600 font-bold">
                                            +5
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-yellow-500">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="font-bold text-slate-700 text-sm">
                                            4.9
                                        </span>
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg text-slate-900 mb-2">
                                    Mastering Digital Product Design
                                </h3>
                                <p className="text-sm text-slate-500 mb-4">
                                    Kelas intensif 3 bulan untuk menjadi Product
                                    Designer handal.
                                </p>
                                <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
                                    <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
                                </div>
                                <p className="text-xs text-right text-slate-400">
                                    75% Selesai
                                </p>
                            </div>
                        </div>

                        {/* Floating Badge 1 */}
                        <div
                            className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 animate-bounce"
                            style={{ animationDuration: "3s" }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 rounded-full">
                                    <CheckCircle className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Status
                                    </p>
                                    <p className="text-sm font-bold text-slate-900">
                                        Lulus Sertifikasi
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Badge 2 */}
                        <div
                            className="absolute -bottom-4 -left-8 bg-white p-4 rounded-xl shadow-xl border border-slate-100 animate-bounce"
                            style={{ animationDuration: "4s" }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-100 rounded-full">
                                    <Users className="w-6 h-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Komunitas
                                    </p>
                                    <p className="text-sm font-bold text-slate-900">
                                        12k+ Members
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Full Width Stats Bar */}
                <div className="mt-20 border-t border-slate-100 pt-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                icon: Users,
                                label: "Alumni Sukses",
                                value: "1,200+",
                            },
                            {
                                icon: BookOpen,
                                label: "Modul Belajar",
                                value: "45+",
                            },
                            {
                                icon: ShieldCheck,
                                label: "Sertifikat",
                                value: "Diakui BNSP",
                            },
                            {
                                icon: Star,
                                label: "Rata-rata Rating",
                                value: "4.9/5.0",
                            },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center group cursor-default"
                            >
                                <div className="p-3 bg-slate-50 rounded-2xl mb-4 group-hover:bg-blue-50 group-hover:scale-110 transition-all duration-300">
                                    <stat.icon
                                        className="w-6 h-6 text-blue-600"
                                        strokeWidth={2.5}
                                    />
                                </div>
                                <span className="text-3xl font-extrabold text-slate-900 mb-1">
                                    {stat.value}
                                </span>
                                <span className="text-sm font-medium text-slate-500">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
