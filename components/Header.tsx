"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { brand } from "@/lib/data";

export const nav = [
  { href: "/teachers", label: "강사 소개" },
  { href: "/classes", label: "수업 안내" },
  { href: "/notices", label: "공지사항" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(72);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // 홈 첫 화면(어두운 히어로) 위에서는 헤더도 어둡게
  const dark = pathname === "/" && !scrolled && !open;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          dark ? "bg-transparent text-white" : "bg-white/85 text-ink backdrop-blur-xl"
        } ${scrolled || open ? "shadow-[0_1px_0_var(--color-line)]" : ""}`}
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo tone={dark ? "light" : "dark"} />

          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative rounded-lg px-4 py-2 text-[15px] font-medium transition-colors aria-[current=page]:font-semibold ${dark ? "text-white/70 hover:text-white" : "text-muted hover:text-ink aria-[current=page]:text-ink"}`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute inset-x-4 -bottom-[17px] h-0.5 rounded-full bg-blue" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum text-[15px] font-semibold">
              {brand.phone}
            </a>
            <Link
              href="/consult"
              className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                dark ? "bg-white text-ink hover:bg-sky" : "bg-ink text-white hover:bg-navy"
              }`}
            >
              상담 신청
            </Link>
          </div>

          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-lg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-[22px]" aria-hidden="true">
              <span className={`absolute left-0 h-[2px] w-full rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-[2px] w-full rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[2px] w-full rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </header>

      {/* header의 backdrop-filter 밖에 두어야 fixed가 화면 기준으로 잡힙니다 */}
      <div id="mobile-menu" hidden={!open} style={{ top: menuTop }} className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white md:hidden">
        <nav aria-label="모바일 메뉴" className="flex min-h-full flex-col px-5 pb-10 pt-2">
          <ul>
            {[{ href: "/", label: "홈" }, ...nav, { href: "/consult", label: "상담 신청" }].map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-5 text-[22px] font-bold tracking-tight aria-[current=page]:text-blue"
                >
                  {item.label}
                  <svg viewBox="0 0 20 20" className="size-5 text-subtle" aria-hidden="true">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-2xl bg-surface p-5">
            <p className="text-sm text-muted">전화 상담</p>
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum mt-1 block text-2xl font-bold">
              {brand.phone}
            </a>
            <p className="mt-1 text-sm text-muted">{brand.hours}</p>
            <Link href="/consult" className="mt-5 block rounded-full bg-ink py-4 text-center font-semibold text-white">
              온라인 상담 신청하기
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
