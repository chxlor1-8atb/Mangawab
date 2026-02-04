'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="container-custom">
                <div className="flex items-center justify-between h-[64px]">
                    <div className="flex items-center gap-8">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <img src="/logo.png" alt="Logo" className="w-[32px] h-[32px] object-contain" />
                            <span className="text-xl font-bold text-gray-900 hidden sm:inline-block">Manga Reader</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-6">
                            <Link href="/" className="text-[15px] font-bold text-gray-900 hover:text-[#00d564] transition-colors">
                                หน้าหลัก
                            </Link>
                            <Link href="/genres" className="text-[15px] font-bold text-gray-900 hover:text-[#00d564] transition-colors">
                                หมวดหมู่
                            </Link>
                            <Link href="/ranking" className="text-[15px] font-bold text-gray-900 hover:text-[#00d564] transition-colors">
                                อันดับ
                            </Link>
                        </nav>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Search Bar - Desktop */}
                        <div className="hidden md:block">
                            <form onSubmit={handleSearch} className="relative">
                                <input
                                    type="text"
                                    placeholder="ค้นหามังงะ..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="bg-gray-100 border-none rounded-full py-2 pl-4 pr-10 text-sm focus:ring-2 focus:ring-[#00d564] w-48 lg:w-64 transition-all"
                                />
                                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#00d564]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </button>
                            </form>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
                            >
                                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                            <Link href="/login" className="hidden sm:block text-[13px] font-bold text-gray-800 bg-gray-100 px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors">
                                เข้าสู่ระบบ
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Search Overlay */}
                {isSearchOpen && (
                    <div className="md:hidden py-4 border-t border-gray-100">
                        <form onSubmit={handleSearch} className="relative px-2">
                            <input
                                autoFocus
                                type="text"
                                placeholder="ค้นหามังงะ..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-gray-100 border-none rounded-full py-3 px-6 text-sm focus:ring-2 focus:ring-[#00d564]"
                            />
                        </form>
                    </div>
                )}


                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-100 animate-fade-in">
                        <div className="flex flex-col gap-4 px-2">
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-50">
                                <img src="/logo.png" alt="Logo" className="w-[24px] h-[24px] object-contain" />
                                <span className="text-lg font-bold text-gray-900">Manga Reader</span>
                            </div>
                            <Link href="/original" className="text-[15px] font-bold text-gray-900 py-2">ออริจินัล</Link>
                            <Link href="/genres" className="text-[15px] font-bold text-gray-900 py-2">หมวดหมู่</Link>
                            <Link href="/ranking" className="text-[15px] font-bold text-gray-900 py-2">อันดับ</Link>
                            <Link href="/canvas" className="text-[15px] font-bold text-gray-900 py-2">แคนวาส</Link>
                            <hr />
                            <Link href="/shop" className="text-[13px] font-bold text-gray-800">WEBTOON SHOP</Link>
                            <Link href="/creators" className="text-[13px] font-bold text-gray-800">Creators 101</Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
