import Link from "next/link";
import { brand } from "@/lib/data";

export function AxisMark({ className = "" }: { className?: string }) {
  // 좌표축 + 원점을 지나는 직선 — 'AXIS'의 심볼
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="currentColor" />
      <path d="M9 6v17h17" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M9 23 24 9" stroke="#f2c14e" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16.5" cy="16" r="1.9" fill="#fff" />
    </svg>
  );
}

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 font-bold tracking-tight ${inverted ? "text-white" : "text-ink"}`}
      aria-label={`${brand.name} 홈`}
    >
      <AxisMark className={`size-8 ${inverted ? "text-navy-soft" : "text-navy"}`} />
      <span className="text-[17px]">
        AXIS<span className="font-medium ml-1">수학</span>
      </span>
    </Link>
  );
}
