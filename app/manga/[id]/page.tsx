'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

import { allMangas, Manga } from '@/app/lib/data';

interface MangaWithEpisodes extends Manga {
    episodes: {
        id: string;
        number: number;
        title: string;
        date: string;
        thumbnail: string;
        isFree: boolean;
    }[];
}

// Mock data helper
const getMangaData = (id: string): MangaWithEpisodes => {
    const mangaFound = (allMangas.find(m => m.id === id) || allMangas[0]) as Manga;
    return {
        ...mangaFound,
        genres: mangaFound.genres || [],
        episodes: Array.from({ length: 10 }, (_, i) => ({
            id: `ep-${10 - i}`,
            number: 10 - i,
            title: `ตอนที่ ${10 - i} - ${i === 0 ? 'จุดเริ่มต้นของการเดินทาง' : 'บททดสอบใหม่'}`,
            date: '2024-02-04',
            thumbnail: `/placeholder-${(i % 5) + 1}.jpg`,
            isFree: i > 2,
        })),
    };
};



export default function MangaDetails() {
    const params = useParams();
    const id = params.id as string;
    const manga = getMangaData(id);

    return (
        <div className="min-h-screen bg-white">
            <Header />

            <main>
                {/* Hero / Cover Section */}
                <div className="relative h-[280px] md:h-[400px] overflow-hidden">
                    <div className="absolute inset-0">
                        <Image
                            src={manga.cover}
                            alt={manga.title}
                            fill
                            className="object-cover blur-xl opacity-30 scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white" />
                    </div>

                    <div className="container-custom relative h-full flex items-end pb-8">
                        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-end md:items-start w-full">
                            {/* Poster */}
                            <div className="relative w-[140px] md:w-[220px] aspect-[3/4] rounded-lg overflow-hidden shadow-2xl border-4 border-white shrink-0 -mb-16 md:mb-0">
                                <Image
                                    src={manga.cover}
                                    alt={manga.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Info */}
                            <div className="flex-1 md:pt-20">
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {manga.genres.map(g => (
                                        <span key={g} className="bg-gray-100 text-gray-800 text-[11px] font-bold px-2 py-0.5 rounded-sm">
                                            {g}
                                        </span>
                                    ))}
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-2 italic">
                                    {manga.title}
                                </h1>
                                <p className="text-gray-500 font-bold mb-4">{manga.altTitle} • {manga.author}</p>

                                <div className="flex items-center gap-6 mb-8 text-sm font-bold text-gray-800">
                                    <div className="flex items-center gap-1">
                                        <svg className="w-5 h-5 text-[#ff4d4d]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        <span className="text-xl">{manga.rating}</span>
                                    </div>
                                    <div className="h-4 w-[1px] bg-gray-200" />
                                    <div className="flex flex-col">
                                        <span className="text-[11px] text-gray-400 uppercase">ยอดผู้รับชม</span>
                                        <span>{manga.views}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[11px] text-gray-400 uppercase">ผู้ติดตาม</span>
                                        <span>{manga.subscribers}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="container-custom py-16 md:py-24">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Episodes List */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                                <h2 className="text-2xl font-black text-gray-900 italic">ตอนทั้งหมด</h2>
                                <button className="text-sm font-bold text-[#00d564]">ตอนแรก</button>
                            </div>

                            <div className="space-y-4">
                                {manga.episodes.map((ep) => (
                                    <Link
                                        key={ep.id}
                                        href={`/manga/${id}/read/${ep.number}`}
                                        className="flex items-center gap-4 group hover:bg-gray-50 p-2 rounded-lg transition-colors border-b border-gray-50 last:border-0"
                                    >
                                        <div className="relative w-24 md:w-32 aspect-video rounded-md overflow-hidden shrink-0 shadow-sm">
                                            <Image
                                                src={ep.thumbnail}
                                                alt={ep.title}
                                                fill
                                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            {!ep.isFree && (
                                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                                    <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-gray-900 group-hover:text-[#00d564] transition-colors truncate">
                                                {ep.title}
                                            </h4>
                                            <p className="text-xs text-gray-400 mt-1 font-medium">{ep.date}</p>
                                        </div>
                                        <div className="text-gray-300 group-hover:text-[#00d564] transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="w-full lg:w-80 space-y-8">
                            <div>
                                <h3 className="text-lg font-black text-gray-900 mb-4 italic">เรื่องย่อ</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {manga.description}
                                </p>
                            </div>

                            <div className="bg-[#f8f8f8] p-6 rounded-xl">
                                <h3 className="text-lg font-black text-gray-900 mb-4 italic">ข้อมูลเพิ่มเติม</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">สถานะ</span>
                                        <span className="font-bold text-[#00d564]">อัปเดตทุกวันจันทร์</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-400">ประเภท</span>
                                        <span className="font-bold text-gray-800">{manga.genres.join(', ')}</span>
                                    </div>
                                </div>
                                <button className="w-full mt-6 bg-black text-white py-3 rounded-full text-sm font-bold hover:bg-gray-800 transition-colors">
                                    ติดตามเรื่องนี้
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
