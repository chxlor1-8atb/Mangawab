'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import MangaCard from '../components/MangaCard';
import { allMangas, genres } from '../lib/data';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function GenresContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const genreParam = searchParams.get('genre');
    const [selectedGenre, setSelectedGenre] = useState<string | null>(genreParam);

    useEffect(() => {
        setSelectedGenre(genreParam);
    }, [genreParam]);

    const handleGenreChange = (genre: string | null) => {
        if (genre) {
            router.push(`/genres?genre=${encodeURIComponent(genre)}`);
        } else {
            router.push('/genres');
        }
    };

    const filteredMangas = selectedGenre
        ? allMangas.filter(m => m.genres.includes(selectedGenre))
        : allMangas;

    return (
        <main className="container-custom py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-black text-gray-900 italic uppercase tracking-tighter mb-4">
                    GENRES <span className="text-[#00d564]">EXPLORE</span>
                </h1>

                {/* Genre Tags */}
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => handleGenreChange(null)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${!selectedGenre ? 'bg-[#00d564] text-white shadow-lg shadow-green-100' : 'bg-white text-gray-500 border border-gray-100 hover:border-green-200'}`}
                    >
                        ทั้งหมด
                    </button>
                    {genres.map((genre) => (
                        <button
                            key={genre.name}
                            onClick={() => handleGenreChange(genre.name)}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${selectedGenre === genre.name ? 'bg-[#00d564] text-white shadow-lg shadow-green-100' : 'bg-white text-gray-500 border border-gray-100 hover:border-green-200'}`}
                        >
                            {genre.icon} {genre.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-800">
                    {selectedGenre ? `หมวดหมู่: ${selectedGenre}` : 'มังงะทั้งหมด'}
                    <span className="ml-2 text-sm text-gray-400 font-medium">({filteredMangas.length} เรื่อง)</span>
                </h2>

                <div className="flex items-center gap-4">
                    <select className="bg-white border-none text-sm font-bold text-gray-600 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00d564] outline-none cursor-pointer">
                        <option>ยอดนิยม</option>
                        <option>มาใหม่</option>
                        <option>คะแนนสูงสุด</option>
                    </select>
                </div>
            </div>

            {filteredMangas.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
                    {filteredMangas.map((manga) => (
                        <MangaCard key={manga.id} {...manga} />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center">
                    <div className="text-6xl mb-4">🏜️</div>
                    <h3 className="text-2xl font-bold text-gray-400">ไม่พบมังงะในหมวดหมู่นี้</h3>
                    <button
                        onClick={() => handleGenreChange(null)}
                        className="mt-6 text-[#00d564] font-bold hover:underline"
                    >
                        ดูมังงะทั้งหมด
                    </button>
                </div>
            )}
        </main>
    );
}

export default function GenresPage() {
    return (
        <div className="min-h-screen bg-[#fafafa]">
            <Header />
            <Suspense fallback={<div className="container-custom py-20 text-center">กำลังโหลด...</div>}>
                <GenresContent />
            </Suspense>
            <Footer />
        </div>
    );
}
