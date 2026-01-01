import { Link } from "@inertiajs/react";
import {
    Star,
    Clock,
    ChevronRight,
    User,
    BookOpen,
    CheckCircle,
} from "lucide-react";

interface CourseProps {
    title: string;
    category: string;
    price: string;
    rating: string;
    duration: string;
    instructor?: string;
    level?: string;
    image?: string;
    originalPrice?: string;
}

export default function CourseCard({
    title,
    category,
    price,
    rating,
    duration,
    instructor = "Tim Ahli",
    level = "All Levels",
    image = "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    originalPrice,
}: CourseProps) {
    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative">
            {/* Image Section with Overlay */}
            <div className="h-52 relative overflow-hidden bg-gray-100">
                {/* Gambar Utama */}
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Gradient Overlay untuk teks agar terbaca jika ada di atas gambar */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge - Floating on Image */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-700 text-[10px] font-bold tracking-wider uppercase rounded-full shadow-sm border border-blue-50">
                        {category}
                    </span>
                </div>

                {/* Preview Button (Appears on Hover) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <button className="bg-white/90 backdrop-blur text-slate-900 p-4 rounded-full shadow-lg hover:scale-110 transition-transform">
                        <BookOpen className="w-6 h-6 fill-current" />
                    </button>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                {/* Metadata: Level & Duration */}
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 bg-gray-50 px-2 py-1 rounded">
                        <BookOpen className="w-3 h-3" />
                        {level}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        {duration}
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {title}
                </h3>

                {/* Instructor Info */}
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-400 to-indigo-500 flex items-center justify-center text-white text-[10px] font-bold">
                        {instructor.charAt(0)}
                    </div>
                    <span className="text-xs text-gray-500 font-medium">
                        {instructor}
                    </span>
                </div>

                {/* Features / Pills (Optional Detail) */}
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    <div className="flex items-center gap-1 text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        <CheckCircle className="w-3 h-3" /> Sertifikat
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                        <User className="w-3 h-3" /> 1.2k Siswa
                    </div>
                </div>

                {/* Footer: Price & Rating */}
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-2">
                    <div>
                        {originalPrice && (
                            <span className="block text-xs text-gray-400 line-through mb-0.5">
                                {originalPrice}
                            </span>
                        )}
                        <div className="flex items-baseline gap-1">
                            <span className="text-xl font-black text-slate-900 tracking-tight">
                                {price}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex flex-col items-end">
                            <div className="flex items-center gap-1 text-yellow-500">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                <span className="text-xs font-bold text-gray-800">
                                    {rating}
                                </span>
                            </div>
                        </div>
                        <button className="p-2 rounded-xl bg-slate-900 text-white shadow-lg shadow-slate-200 hover:bg-blue-600 hover:scale-105 transition-all duration-300">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
