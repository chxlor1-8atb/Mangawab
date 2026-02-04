'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { allMangas } from '../lib/data';

export default function RankingPage() {
    const sortedMangas = [...allMangas].sort((a, b) => (a.rank || 99) - (b.rank || 99));

    return (
        <div className="min-h-screen bg-[#fafafa]">
            <Header />

            <main className="container-custom py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 italic uppercase tracking-tighter mb-2">
                            RANKING <span className="text-[#00d564]">TOP 100</span>
                        </h1>
                        <p className="text-gray-500 font-bold">อันดับมังงะสุดฮิตประจำสัปดาห์</p>
                    </div>

                    <div className="flex gap-2">
                        {['รายวัน', 'รายสัปดาห์', 'รายเดือน'].map((tab, i) => (
                            <button
                                key={tab}
                                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${i === 1 ? 'bg-black text-white' : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-200'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    {sortedMangas.map((manga, index) => (
                        <Link
                            key={manga.id}
                            href={`/manga/${manga.id}`}
                            className="bg-white rounded-2xl p-6 flex items-center gap-8 group hover:shadow-2xl hover:shadow-black/5 transition-all duration-300 border border-transparent hover:border-gray-100 relative overflow-hidden"
                        >
                            {/* Hover Background Accent */}
                            <div className="absolute left-0 top-0 bottom-0 w-0 bg-[#00d564] group-hover:w-1.5 transition-all duration-300" />

                            <div className="w-12 text-center shrink-0">
                                <span className={`text-4xl font-black italic transition-all duration-300 group-hover:scale-110 block ${index === 0 ? 'text-[#FFD700] drop-shadow-[0_2px_4px_rgba(255,215,0,0.3)]' :
                                    index === 1 ? 'text-[#C0C0C0]' :
                                        index === 2 ? 'text-[#CD7F32]' :
                                            'text-gray-200'
                                    }`}>
                                    {index + 1}
                                </span>
                                {manga.rankChange !== undefined && (
                                    <div className={`text-[10px] font-bold flex items-center justify-center gap-0.5 mt-1 transition-opacity duration-300 group-hover:opacity-0 ${manga.rankChange > 0 ? 'text-blue-500' : manga.rankChange < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                                        {manga.rankChange > 0 ? '▲' : manga.rankChange < 0 ? '▼' : '-'}
                                        {Math.abs(manga.rankChange) || ''}
                                    </div>
                                )}
                            </div>

                            <div className="relative w-20 aspect-[3/4] rounded-lg overflow-hidden shrink-0 shadow-md">
                                <Image
                                    src={manga.cover}
                                    alt={manga.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap gap-2 mb-1">
                                    {manga.genres.slice(0, 2).map(g => (
                                        <span key={g} className="text-[10px] font-bold text-[#00d564] uppercase tracking-wider">{g}</span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00d564] transition-colors truncate">
                                    {manga.title}
                                </h3>
                                <p className="text-sm text-gray-400 font-medium truncate mt-1 group-hover:text-gray-600 transition-colors">{manga.author}</p>
                            </div>

                            <div className="hidden md:flex flex-col items-end gap-2 shrink-0 pr-4 text-right transition-transform duration-300 group-hover:-translate-x-4">
                                <div className="flex items-center gap-1 text-[#ff4d4d] font-bold">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    <span>{manga.rating}</span>
                                </div>
                                <div className="text-[11px] text-gray-400 font-bold uppercase group-hover:text-[#00d564] transition-colors">
                                    {manga.views} VIEWS
                                </div>
                            </div>

                            {/* Slide-in Action Button */}
                            <div className="absolute right-0 top-0 bottom-0 flex items-center px-4 bg-[#00d564] text-white font-black text-sm translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out">
                                <div className="flex items-center gap-2">
                                    <span>อ่านตอนนี้</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
