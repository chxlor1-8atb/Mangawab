'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { allMangas } from '@/app/lib/data';

export default function ReaderPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const chapter = params.chapter as string;

    const manga = allMangas.find(m => m.id === id) || allMangas[0];

    // Mock images for the manga chapter
    const images = Array.from({ length: 8 }, (_, i) => `/placeholder-${(i % 12) + 1}.jpg`);


    return (
        <div className="min-h-screen bg-black">
            {/* Top Navigation */}
            <header className="fixed top-0 inset-x-0 h-14 bg-black/80 backdrop-blur-md z-50 flex items-center justify-between px-4 border-b border-white/10">
                <div className="flex items-center gap-4 text-white">
                    <button onClick={() => router.back()} className="p-2 hover:bg-white/10 rounded-full">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <div>
                        <h1 className="text-sm font-bold truncate max-w-[150px] md:max-w-xs">ตอนที่ {chapter}</h1>
                        <p className="text-[10px] text-gray-400 font-medium">{manga.title}</p>

                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 text-white hover:bg-white/10 rounded-full">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                    </button>
                    <button className="p-2 text-white hover:bg-white/10 rounded-full">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                    </button>
                </div>
            </header>

            {/* Reader Area */}
            <main className="pt-14 pb-24 md:max-w-3xl mx-auto flex flex-col items-center">
                {images.map((img, index) => (
                    <div key={index} className="relative w-full aspect-[2/3] md:aspect-auto">
                        <Image
                            src={img}
                            alt={`Page ${index + 1}`}
                            width={800}
                            height={1200}
                            className="w-full h-auto object-contain select-none"
                            priority={index < 2}
                        />
                    </div>
                ))}

                {/* End of Chapter */}
                <div className="w-full py-20 px-4 text-center">
                    <div className="bg-white/5 rounded-2xl p-10 border border-white/5">
                        <h2 className="text-2xl font-black text-white italic mb-6">คุณอ่านมาถึงตอนจบแล้ว</h2>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <Link
                                href={`/manga/${id}/read/${parseInt(chapter) - 1}`}
                                className="px-8 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-all"
                            >
                                ตอนก่อนหน้า
                            </Link>
                            <Link
                                href={`/manga/${id}/read/${parseInt(chapter) + 1}`}
                                className="px-8 py-3 rounded-full bg-[#00d564] text-white font-bold hover:bg-[#00c554] transition-all"
                            >
                                ตอนต่อไป
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Controls */}
            <footer className="fixed bottom-0 inset-x-0 h-16 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center px-4 border-t border-white/5">
                <div className="flex items-center gap-12 text-white/60">
                    <button className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                        <span className="text-[10px] font-bold">1.2K</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[#00d564]">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-2 1.5l-1-1v-6.5zM6 10.333v5.43c0 .131.026.26.077.38l1.32 3.127A1.5 1.5 0 008.777 20h2.445c.67 0 1.258-.444 1.442-1.09l1.24-4.34a1.5 1.5 0 00-1.442-1.91H9V9l1.838-5.514a1.5 1.5 0 012.848 0L15 8h3.5a1.5 1.5 0 011.5 1.5v2.5a1.5 1.5 0 01-.15.65l-2 4.5A1.5 1.5 0 0116.5 18H16v2h.5c1.02 0 1.956-.516 2.5-1.383.544.867 1.48 1.383 2.5 1.383h.5v-10h-.5c-.38 0-.74-.11-1.04-.31a2.49 2.49 0 00-.46-3.19 1.5 1.5 0 00-1.5-2.5l-3.5 0-1.01-3.03a3 3 0 00-5.696 0L11 6V11H8.5a1.5 1.5 0 01-1.5-1.5v-.5a1.5 1.5 0 01-1 1.333z" /></svg>
                        <span className="text-[10px] font-bold">4.8K</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                        <span className="text-[10px] font-bold">Book</span>
                    </button>
                </div>
            </footer>
        </div>
    );
}
