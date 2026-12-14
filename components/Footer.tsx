import Link from "next/link";
import Logo from "./Logo";
import { brand } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/65">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_0.8fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
            {brand.tagline}.
            <br />
            중등부·고등부 수학 소수 정예 학원
          </p>
        </div>
        <div className="text-[15px]">
          <h2 className="font-semibold text-white">상담 문의</h2>
          <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum mt-3 block text-2xl font-bold text-white">
            {brand.phone}
          </a>
          <p className="mt-2">{brand.hours}</p>
          <p>{brand.closed}</p>
        </div>
        <div className="text-[15px]">
          <h2 className="font-semibold text-white">오시는 길</h2>
          <p className="mt-3 leading-relaxed">{brand.address}</p>
          <p className="mt-2">건물 내 주차 1시간 무료</p>
        </div>
        <nav aria-label="하단 메뉴" className="text-[15px]">
          <h2 className="font-semibold text-white">바로가기</h2>
          <ul className="mt-3 space-y-2">
            <li><Link className="hover:text-white" href="/teachers">강사 소개</Link></li>
            <li><Link className="hover:text-white" href="/classes">수업 안내</Link></li>
            <li><Link className="hover:text-white" href="/notices">공지사항</Link></li>
            <li><Link className="hover:text-white" href="/consult">상담 신청</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-6 text-[13px] text-white/45 md:flex-row md:justify-between">
          <p>© 2026 {brand.name}. All rights reserved.</p>
          <p>Photos by Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
