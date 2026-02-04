'use client';

import Image from 'next/image';
import Link from 'next/link';

interface MangaCardProps {
    id: string;
    title: string;
    cover: string;
    rating?: number;
    chapters?: number;
    status?: 'ongoing' | 'completed';
    isNew?: boolean;
    isHot?: boolean;
    rank?: number;
    rankChange?: number;
    genre?: string;
    genres?: string[];
    description?: string;
}

export default function MangaCard({
    id,
    title,
    cover,
    isNew,
    isHot,
    rank,
    rankChange,
    genre,
    genres,
    rating,
    chapters,
    status,
    description,
}: MangaCardProps) {
    const displayGenre = genre || (genres && genres.length > 0 ? genres[0] : null);

    return (
        <Link href={`/manga/${id}`} className="group block mb-4 transition-all duration-300 hover:-translate-y-1">
            <div className="relative mb-2">
                {/* Image Container - Dynamic Aspect Ratio */}
                <div className={`relative ${rank ? 'aspect-square' : 'aspect-[3/4]'} overflow-hidden rounded-[8px] bg-gray-100 shadow-sm border border-black/5 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-shadow duration-500`}>
                    <Image
                        src={cover}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 50vw, 200px"
                        className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Premium Hover Popup Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 ease-in-out z-10 flex flex-col justify-end p-4">
                        {description && (
                            <p className="text-white text-[11px] font-medium leading-[1.4] line-clamp-3 mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                {description}
                            </p>
                        )}
                        <div className="bg-[#00d564] text-white text-[12px] font-black py-2.5 rounded-sm text-center transform translate-y-8 group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-xl hover:bg-white hover:text-[#00d564] transition-colors uppercase tracking-wider">
                            อ่านเลย
                        </div>
                    </div>

                    {/* New/Hot Badges - Hidden on hover to clear the popup */}
                    <div className="absolute top-0 left-0 flex flex-col items-start z-20 group-hover:opacity-0 transition-opacity duration-300">
                        {isNew && (
                            <div className="bg-[#00d564] text-white text-[10px] font-black px-1.5 py-0.5 rounded-br-sm shadow-sm">
                                NEW
                            </div>
                        )}
                        {isHot && (
                            <div className="bg-[#ff4d4d] text-white text-[10px] font-black px-1.5 py-0.5 rounded-br-sm shadow-sm mt-0.5">
                                HOT
                            </div>
                        )}
                    </div>

                    {/* Webtoon Ranking Number - Overlapping Style */}
                    {rank && (
                        <div className="absolute bottom-[-14px] left-[-4px] select-none pointer-events-none z-30 group-hover:scale-110 group-hover:translate-x-1 group-hover:translate-y-[-4px] transition-transform duration-500">
                            <span className={`text-7xl font-black italic leading-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)] ${rank === 1 ? 'text-[#FFD700] drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]' :
                                rank === 2 ? 'text-[#C0C0C0]' :
                                    rank === 3 ? 'text-[#CD7F32]' :
                                        'text-white'
                                }`} style={{
                                    WebkitTextStroke: rank <= 3 ? '2px rgba(0,0,0,0.8)' : '2px black',
                                    paintOrder: 'stroke fill',
                                }}>
                                {rank}
                            </span>
                        </div>
                    )}
                </div>

                {/* Rank Change Indicator - Next to the number */}
                {rank && rankChange !== undefined && (
                    <div className="absolute bottom-0 left-[60px] flex items-center gap-1 z-30 pb-1 group-hover:opacity-0 transition-opacity duration-300">
                        {rankChange > 0 ? (
                            <span className="text-[#00d564] text-[12px] font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">▲ {rankChange}</span>
                        ) : rankChange < 0 ? (
                            <span className="text-red-500 text-[12px] font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">▼ {Math.abs(rankChange)}</span>
                        ) : (
                            <span className="text-gray-400 text-[12px] font-bold">-</span>
                        )}
                    </div>
                )}
            </div>

            {/* Info Section */}
            <div className="mt-3 px-1">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-[#222] text-[15px] leading-[1.4] line-clamp-2 min-h-[42px] group-hover:text-[#00d564] transition-colors duration-300 flex-1">
                        {title}
                    </h3>
                </div>

                <div className="flex items-center justify-between mt-2">
                    {displayGenre ? (
                        <p className="text-[#999] text-[12px] font-medium uppercase tracking-widest">
                            {displayGenre}
                        </p>
                    ) : chapters ? (

                        <p className="text-[#00d564] text-[13px] font-bold italic">
                            ตอนที่ {chapters}
                        </p>
                    ) : null}

                    {rating && !rank && (
                        <div className="flex items-center gap-0.5">
                            <svg className="w-2.5 h-2.5 text-[#ff4d4d]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                            <span className="text-[#222] text-[11px] font-bold">{rating.toFixed(1)}</span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}
