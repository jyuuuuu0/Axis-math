import Link from "next/link";
import Logo from "./Logo";
import { brand } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{brand.tagline}. 중등부·고등부 수학 소수반.</p>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-white/45">전화</dt>
            <dd className="tnum text-white">{brand.phone}</dd>
          </div>
          <div>
            <dt className="text-white/45">운영 시간</dt>
            <dd className="text-white">{brand.hours}</dd>
          </div>
          <div>
            <dt className="text-white/45">주소</dt>
            <dd className="text-white">{brand.address}</dd>
          </div>
        </dl>
        <ul className="space-y-2.5 text-sm">
          <li><Link className="hover:text-white" href="/teachers">강사 소개</Link></li>
          <li><Link className="hover:text-white" href="/classes">수업 안내</Link></li>
          <li><Link className="hover:text-white" href="/notices">공지사항</Link></li>
          <li><Link className="hover:text-white" href="/consult">상담 신청</Link></li>
        </ul>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/45 md:px-8">
          포트폴리오용 가상 사이트 · 사진 출처 Unsplash (Unsplash License)
        </p>
      </div>
    </footer>
  );
}
