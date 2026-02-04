import Link from 'next/link';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MangaCard from './components/MangaCard';
import Footer from './components/Footer';

import { allMangas, genres } from './lib/data';

const trendingMangas = allMangas.filter(m => m.isHot);
const latestUpdates = allMangas.slice(0, 6);
const rankingMangas = [...allMangas].sort((a, b) => (a.rank || 99) - (b.rank || 99));


export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />

      <main className="relative">
        {/* Floating Sidebar (Webtoon Style) */}
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center">
          <div className="bg-white border border-gray-200 border-r-0 rounded-l-lg py-6 px-2 shadow-xl cursor-pointer hover:bg-gray-50 transition-all transform hover:-translate-x-1">
            <div className="text-[11px] font-black text-gray-800 [writing-mode:vertical-rl] flex items-center gap-3">
              RECENTLY VIEWED
              <svg className="w-3 h-3 rotate-180 text-[#00d564]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M9 5l7 7-7 7" /></svg>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <HeroSection />

        {/* Rank Recommendation (Top 5 Horizontal) */}
        <section className="bg-white border-b border-gray-100">
          <div className="container-custom py-20 md:py-24">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-3">
                <span className="bg-black text-white text-xs font-black px-2 py-1 italic rounded-sm">TOP 10</span>
                <h2 className="text-4xl font-black text-gray-900 tracking-tight italic uppercase">เรื่องยอดนิยมประจำสัปดาห์</h2>
              </div>
              <Link href="/ranking" className="text-gray-400 text-sm font-bold flex items-center gap-1 hover:text-[#00d564] transition-colors">
                ดูอันดับทั้งหมด <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-16">
              {rankingMangas.slice(0, 10).map((manga) => (
                <MangaCard key={manga.id} {...manga} />
              ))}
            </div>
          </div>
        </section>

        {/* Latest Updates Section */}
        <section className="container-custom py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-14 gap-6">
            <div>
              <h2 className="text-4xl font-black text-gray-900 italic uppercase tracking-tighter">อัปเดตตอนใหม่วันนี้</h2>
              <div className="h-2 w-24 bg-[#00d564] mt-3 rounded-full" />
            </div>

            <nav className="flex items-center gap-1 bg-gray-100 p-1.5 rounded-full self-start md:self-auto">
              {['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'].map((day, i) => (
                <button
                  key={day}
                  className={`px-5 py-2 rounded-full text-[13px] font-bold transition-all ${i === 2 ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {day}
                </button>
              ))}
            </nav>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-16">
            {latestUpdates.map((manga) => (
              <MangaCard key={manga.id} {...manga} />
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <button className="px-12 py-4 border-2 border-gray-200 rounded-full font-bold text-gray-800 hover:bg-gray-50 hover:border-[#00d564] hover:text-[#00d564] transition-all flex items-center gap-2 group">
              ดูอัปเดตเพิ่มเติม <svg className="w-4 h-4 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        </section>

        {/* Genres Section */}
        <section className="container-custom py-20 md:py-24">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-gray-900 italic uppercase tracking-tighter mb-3">📚 เรียกดูตามหมวดหมู่</h2>
            <p className="text-gray-500 font-medium text-lg">ค้นหามังงะที่คุณชอบตามแนวที่สนใจ</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'แอ็คชั่น', icon: '⚔️', color: 'bg-red-500' },
              { name: 'โรแมนติก', icon: '💕', color: 'bg-pink-500' },
              { name: 'แฟนตาซี', icon: '🔮', color: 'bg-purple-500' },
              { name: 'ตลก', icon: '😄', color: 'bg-yellow-500' },
              { name: 'ดราม่า', icon: '🎭', color: 'bg-blue-500' },
              { name: 'สยองขวัญ', icon: '👻', color: 'bg-gray-800' },
              { name: 'ผจญภัย', icon: '🗺️', color: 'bg-green-500' },
              { name: 'กีฬา', icon: '⚽', color: 'bg-orange-500' },
              { name: 'ไซไฟ', icon: '🚀', color: 'bg-cyan-500' },
              { name: 'ลึกลับ', icon: '🔍', color: 'bg-indigo-500' },
              { name: 'โรงเรียน', icon: '🎓', color: 'bg-teal-500' },
              { name: 'ต่อสู้', icon: '🥊', color: 'bg-rose-500' },
            ].map((genre) => (
              <a
                key={genre.name}
                href={`/genres?genre=${genre.name}`}
                className={`group relative overflow-hidden rounded-xl p-6 ${genre.color} hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg`}
              >
                <div className="text-4xl mb-2">{genre.icon}</div>
                <h3 className="text-white font-bold text-lg">{genre.name}</h3>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </a>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="container-custom py-12">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 md:p-12 text-center shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              รับข่าวสารมังงะใหม่ล่าสุด
            </h2>
            <p className="text-green-50 mb-8 max-w-2xl mx-auto">
              สมัครรับข่าวสารเพื่อไม่พลาดมังงะใหม่และตอนใหม่ที่คุณรอคอย
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="อีเมลของคุณ"
                className="flex-1 px-6 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                สมัครเลย
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
