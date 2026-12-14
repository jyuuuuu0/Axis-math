import Link from "next/link";
import { brand } from "@/lib/data";

/**
 * AXIS 심볼 — 'A'의 두 획을 좌표평면의 두 직선으로, 가로획을 x축 화살표로 그렸습니다.
 * 배경 없이 선만 쓰므로 밝은 배경·어두운 배경 모두에 올릴 수 있어요.
 */
export function AxisSymbol({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const main = tone === "dark" ? "#0a1a3f" : "#ffffff";
  const accent = tone === "dark" ? "#2f5bea" : "#8fb0ff";
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <path d="M6 35 L19 5" stroke={main} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M19 5 L32 35" stroke={main} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M3 24 H34" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M31 20.5 L36.5 24 L31 27.5" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="24" r="2.6" fill={tone === "dark" ? "#ffffff" : "#0a1a3f"} stroke={accent} strokeWidth="2.4" />
    </svg>
  );
}

export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${brand.name} 홈`}>
      <AxisSymbol className="size-9 transition-transform duration-300 group-hover:-rotate-6" tone={tone} />
      <span className={`flex flex-col leading-none ${tone === "dark" ? "text-ink" : "text-white"}`}>
        <span className="text-[19px] font-extrabold tracking-[0.08em]">AXIS</span>
        <span className={`mt-1 text-[11px] font-semibold tracking-[0.18em] ${tone === "dark" ? "text-muted" : "text-white/60"}`}>
          수학학원
        </span>
      </span>
    </Link>
  );
}
