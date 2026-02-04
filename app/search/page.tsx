'use client';

import { useSearchParams } from 'next/navigation';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MangaCard from '../components/MangaCard';
import { allMangas } from '../lib/data';
import { useEffect, useState, Suspense } from 'react';

function SearchContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState(allMangas);

    useEffect(() => {
        if (!query) {
            setResults(allMangas);
            return;
        }

        const filtered = allMangas.filter(m =>
            m.title.toLowerCase().includes(query.toLowerCase()) ||
            m.altTitle?.toLowerCase().includes(query.toLowerCase()) ||
            m.author?.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
    }, [query]);

    return (
        <main className="container-custom py-12">
            <div className="mb-12">
                <h1 className="text-3xl font-black text-gray-900 italic uppercase">
                    SEARCH <span className="text-[#00d564]">RESULTS</span>
                </h1>
                {query && (
                    <p className="text-gray-500 font-bold mt-2">
                        ผลการค้นหาสำหรับ: <span className="text-black">"{query}"</span>
                    </p>
                )}
            </div>

            {results.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-10">
                    {results.map((manga) => (
                        <MangaCard key={manga.id} {...manga} />
                    ))}
                </div>
            ) : (
                <div className="py-20 text-center">
                    <div className="text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold text-gray-400">ไม่พบผลการค้นหาที่คุณต้องการ</h3>
                    <p className="text-gray-500 mt-2">ลองใช้คำค้นหาอื่น หรือกลับไปที่หน้าหลัก</p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="mt-8 px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all"
                    >
                        กลับหน้าหลัก
                    </button>
                </div>
            )}
        </main>
    );
}

export default function SearchPage() {
    return (
        <div className="min-h-screen bg-[#fafafa]">
            <Header />
            <Suspense fallback={<div className="container-custom py-20 text-center">กำลังค้นหา...</div>}>
                <SearchContent />
            </Suspense>
            <Footer />
        </div>
    );
}
