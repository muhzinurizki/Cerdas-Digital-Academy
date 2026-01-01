// resources/js/Components/Landing/Footer.tsx
import {
    BookOpen,
    Instagram,
    Twitter,
    Youtube,
    Mail,
    MapPin,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                {/* Brand Column */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white">
                        <BookOpen className="w-8 h-8 text-blue-500" />
                        <span className="text-2xl font-bold tracking-tight">
                            CerdasDigital
                        </span>
                    </div>
                    <p className="text-sm leading-relaxed">
                        Platform edukasi digital terbaik untuk mencetak talenta
                        IT yang siap bersaing di level global.
                    </p>
                    <div className="flex gap-4">
                        <Instagram className="w-5 h-5 hover:text-pink-500 cursor-pointer transition" />
                        <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer transition" />
                        <Youtube className="w-5 h-5 hover:text-red-500 cursor-pointer transition" />
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-white font-bold mb-6">Program</h4>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Web Development
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                UI/UX Design
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Digital Marketing
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Data Science
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h4 className="text-white font-bold mb-6">Bantuan</h4>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Tentang Kami
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                FAQ
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Kebijakan Privasi
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="hover:text-blue-400 transition"
                            >
                                Syarat & Ketentuan
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-white font-bold mb-6">Kontak</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-blue-500" />{" "}
                            support@cerdasdigital.id
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-blue-500 mt-1" />
                            Jakarta Selatan, Indonesia
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 text-center text-xs">
                <p>&copy; 2026 CerdasDigital Academy. All rights reserved.</p>
            </div>
        </footer>
    );
}
