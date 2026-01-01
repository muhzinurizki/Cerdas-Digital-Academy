import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Landing/Navbar";
import Hero from "@/Components/Landing/Hero";
import CourseCard from "@/Components/Landing/CourseCard";
import Footer from "@/Components/Landing/Footer"; // Assuming Footer is a component, not a type
import { Sparkles, ArrowRight, TrendingUp, Users, Award } from "lucide-react";

export default function Welcome({ auth }: any) {
    // Data dummy yang diperkaya untuk mencocokkan interface CourseCard
    const dummyCourses = [
        {
            id: 1,
            title: "Fullstack Laravel 12 & Inertia.js",
            category: "Web Development",
            price: "Rp 499.000",
            rating: "4.9",
            duration: "24 Jam",
            instructor: "Sarah Dev",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            originalPrice: "Rp 999.000",
            courseLink: "#",
        },
        {
            id: 2,
            title: "Mastering UI/UX Design with Figma",
            category: "Design",
            price: "Rp 350.000",
            rating: "4.8",
            duration: "18 Jam",
            instructor: "Andi Designer",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            originalPrice: "Rp 700.000",
            courseLink: "#",
        },
        {
            id: 3,
            title: "Social Media Organic Growth Strategy",
            category: "Marketing",
            price: "Rp 299.000",
            rating: "4.7",
            duration: "12 Jam",
            instructor: "Bima Marketing",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            courseLink: "#",
        },
    ];

    return (
        <>
            <Head title="CerdasDigital Academy - Investasi Skill Digital" />

            <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
                <Navbar auth={auth} />

                <main>
                    <Hero />

                    {/* Stats Section (Social Proof) - Tambahan untuk kredibilitas */}
                    <section className="bg-white border-b border-slate-100 py-12">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
                                {[
                                    {
                                        icon: Users,
                                        label: "Siswa Aktif",
                                        value: "12,000+",
                                    },
                                    {
                                        icon: TrendingUp,
                                        label: "Kelas Sukses",
                                        value: "150+",
                                    },
                                    {
                                        icon: Award,
                                        label: "Instruktur",
                                        value: "50+",
                                    },
                                    {
                                        icon: Sparkles,
                                        label: "Rating Rata-rata",
                                        value: "4.9/5.0",
                                    },
                                ].map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col items-center justify-center px-4 group"
                                    >
                                        <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                            <stat.icon className="w-6 h-6" />
                                        </div>
                                        <dt className="text-3xl font-extrabold text-slate-900">
                                            {stat.value}
                                        </dt>
                                        <dd className="text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">
                                            {stat.label}
                                        </dd>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Featured Courses Section */}
                    <section
                        id="courses"
                        className="max-w-7xl mx-auto py-24 px-6"
                    >
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4 border border-blue-100">
                                    <Sparkles className="w-3 h-3" />
                                    Rekomendasi Terbaik
                                </div>
                                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                                    Tingkatkan Skill <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                        Digital Anda
                                    </span>
                                </h2>
                                <p className="mt-4 text-lg text-slate-600">
                                    Pilih kurikulum yang disusun oleh praktisi
                                    industri dan mulai bangun portofolio
                                    impianmu hari ini.
                                </p>
                            </div>

                            <Link
                                href="#"
                                className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-blue-600 transition-colors group"
                            >
                                Lihat Semua Kursus
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {dummyCourses.map((course) => (
                                <CourseCard key={course.id} {...course} />
                            ))}
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="bg-slate-900 py-20">
                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                                Siap Bergabung dengan Komunitas Kami?
                            </h2>
                            <p className="text-slate-400 mb-8 text-lg">
                                Dapatkan akses ke materi eksklusif, mentoring
                                langsung, dan sertifikat profesional.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/30">
                                    Daftar Sekarang
                                </button>
                                <button className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white border border-slate-700 rounded-xl font-bold hover:bg-slate-700 transition">
                                    Hubungi Kami
                                </button>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer /> {/* Footer component does not require props based on its definition */}
            </div>
        </>
    );
}
