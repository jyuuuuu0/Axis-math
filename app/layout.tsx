import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { brand } from "@/lib/data";

export const metadata: Metadata = {
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.short}` },
  description: "8명 정원 소수반, 주간 오답 클리닉, 월간 학부모 리포트. 중등부·고등부 수학 전문 학원 (포트폴리오용 가상 사이트).",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e1b36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-dvh flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2"
        >
          본문으로 건너뛰기
        </a>
        <div className="bg-ink text-white/80 text-[13px] text-center px-4 py-2">
          포트폴리오용 가상 학원 사이트입니다. 실제 학원·강사·후기와 관계가 없습니다.
        </div>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
