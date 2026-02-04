'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface FeaturedManga {
    id: string;
    title: string;
    description: string;
    cover: string;
    banner: string;
    rating: number;
    genres: string[];
}

const featuredMangas: FeaturedManga[] = [
    {
        id: '1',
        title: 'ดาบพิฆาตอสูร',
        description: 'เรื่องราวของทันจิโร่ คามาโดะ เด็กหนุ่มที่ต้องกลายเป็นนักฆ่าอสูรเพื่อแก้แค้นให้ครอบครัวและช่วยน้องสาวที่กลายเป็นอสูร',
        cover: '/placeholder-manga-1.jpg',
        banner: '/placeholder-banner-1.jpg',
        rating: 9.2,
        genres: ['แอ็คชั่น', 'ผจญภัย', 'แฟนตาซี'],
    },
    {
        id: '2',
        title: 'วันพีซ',
        description: 'การผจญภัยของมังกี้ ดี. ลูฟี่ และลูกเรือโจรสลัดหมวกฟางในการค้นหาสมบัติวันพีซและเป็นราชาโจรสลัด',
        cover: '/placeholder-manga-2.jpg',
        banner: '/placeholder-banner-2.jpg',
        rating: 9.5,
        genres: ['แอ็คชั่น', 'ผจญภัย', 'ตลก'],
    },
    {
        id: '3',
        title: 'โตเกียว รีเวนเจอร์ส',
        description: 'ทาเคมิจิ ฮานางากิ ได้รับโอกาสย้อนเวลากลับไปช่วยชีวิตแฟนสาวและเปลี่ยนแปลงอนาคต',
        cover: '/placeholder-manga-3.jpg',
        banner: '/placeholder-banner-3.jpg',
        rating: 8.9,
        genres: ['แอ็คชั่น', 'ดราม่า', 'ย้อนเวลา'],
    },
];

export default function HeroSection() {
    const currentManga = featuredMangas[0]; // ใช้เรื่องแรกเป็นตัวอย่าง

    return (
        <div className="relative h-[480px] overflow-hidden bg-black">
            <div className="absolute inset-0">
                <Image
                    src={currentManga.banner}
                    alt={currentManga.title}
                    fill
                    sizes="100vw"
                    className="object-cover opacity-80"
                    priority
                />
                {/* Webtoon Style Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full container-custom flex items-center">
                <div className="max-w-xl">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-[#00d564] text-white text-[11px] font-black px-2 py-0.5 rounded-sm uppercase italic">Original</span>
                        <div className="h-4 w-[1px] bg-white/30" />
                        <span className="text-white/90 text-[13px] font-bold">อัปเดตทุกวันจันทร์</span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight italic drop-shadow-2xl">
                        {currentManga.title}
                    </h1>

                    <p className="text-white/80 text-lg mb-8 line-clamp-2 max-w-lg leading-relaxed font-medium">
                        {currentManga.description}
                    </p>

                    <div className="flex gap-4">
                        <Link href={`/manga/${currentManga.id}`} className="bg-[#00d564] text-white px-8 py-3.5 rounded-full font-black text-lg hover:bg-[#00c554] transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(0,213,100,0.4)]">
                            อ่านตอนนี้
                        </Link>
                    </div>
                </div>
            </div>

            {/* Pagination Style Dots */}
            <div className="absolute bottom-8 right-12 flex gap-2">
                {[0, 1, 2].map((i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all ${i === 0 ? 'w-8 bg-[#00d564]' : 'w-2 bg-white/30'}`} />
                ))}
            </div>
        </div>
    );
}
