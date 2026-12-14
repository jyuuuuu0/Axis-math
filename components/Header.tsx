"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

export const nav = [
  { href: "/teachers", label: "강사 소개" },
  { href: "/classes", label: "수업 안내" },
  { href: "/notices", label: "공지사항" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(64);
  const headerRef = useRef<HTMLElement>(null);

  // 페이지가 바뀌면 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  // 메뉴가 열려 있으면 뒤 화면 스크롤을 막고, Esc로 닫기
  useEffect(() => {
    if (!open) return;
    // 상단 안내 띠 때문에 헤더 위치가 달라지므로, 열 때 헤더 아래 위치를 잽니다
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Logo />

        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-md px-3.5 py-2 text-[15px] transition-colors ${
                    isActive(item.href)
                      ? "font-semibold text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="ml-3">
              <Link
                href="/consult"
                className="rounded-full bg-navy px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-ink"
              >
                상담 신청
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-md md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>
    </header>

      {/* 모바일 메뉴 — header의 backdrop-filter 밖에 두어야 fixed가 화면 기준으로 잡힙니다 */}
      <div
        id="mobile-menu"
        hidden={!open}
        style={{ top: menuTop }}
        className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white md:hidden"
      >
        <nav aria-label="모바일 메뉴" className="grid-paper flex min-h-full flex-col px-5 pb-10 pt-4">
          <ul className="divide-y divide-line border-b border-line">
            {[{ href: "/", label: "홈" }, ...nav].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === "/" ? (pathname === "/" ? "page" : undefined) : isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-5 text-2xl font-bold tracking-tight aria-[current=page]:text-navy-soft"
                >
                  {item.label}
                  <svg viewBox="0 0 20 20" className="size-5 text-muted" aria-hidden="true">
                    <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/consult"
            className="mt-8 rounded-full bg-navy py-4 text-center text-lg font-semibold text-white"
          >
            상담 신청하기
          </Link>
          <p className="mt-4 text-center text-sm text-muted">
            전화 상담 <a href="tel:0620000000" className="font-semibold text-ink tnum">062-000-0000</a>
          </p>
        </nav>
      </div>
    </>
  );
}
