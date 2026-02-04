import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manga Reader - อ่านมังงะออนไลน์",
  description: "แพลตฟอร์มอ่านมังงะออนไลน์ที่ดีที่สุด พร้อมมังงะหลากหลายแนว อัพเดทใหม่ทุกวัน",
  keywords: "manga, มังงะ, อ่านมังงะ, webtoon, การ์ตูน",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
