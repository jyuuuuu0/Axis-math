"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Notice } from "@/lib/notices";

function fmt(iso: string) {
  return iso.slice(0, 10).replaceAll("-", ".");
}

export default function NoticeList({ notices }: { notices: Notice[] }) {
  const categories = useMemo(() => ["전체", ...Array.from(new Set(notices.map((n) => n.category)))], [notices]);
  const [cat, setCat] = useState("전체");
  const [q, setQ] = useState("");

  const list = notices.filter(
    (n) => (cat === "전체" || n.category === cat) && (q.trim() === "" || (n.title + n.body).includes(q.trim())),
  );

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="분류" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">공지 검색</span>
          <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-subtle" aria-hidden="true" fill="none">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
            <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="제목이나 내용으로 검색"
            className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-[15px] outline-none transition-colors focus:border-ink"
          />
        </label>
      </div>

      <p className="mt-8 text-sm text-muted">
        <span className="tnum font-semibold text-ink">{list.length}</span>건
      </p>

      {list.length === 0 ? (
        <div className="mt-3 rounded-[24px] border border-dashed border-line py-20 text-center">
          <p className="font-semibold">찾는 공지가 없어요</p>
          <p className="mt-1 text-sm text-muted">다른 검색어를 입력하거나 분류를 ‘전체’로 바꿔 보세요.</p>
        </div>
      ) : (
        <ul className="mt-3 border-t-2 border-ink">
          {list.map((n) => (
            <li key={n.id} className="border-b border-line">
              <Link href={`/notices/${n.id}`} className="group grid gap-2 px-2 py-6 transition-colors hover:bg-surface md:grid-cols-[5.5rem_1fr_6.5rem] md:items-center md:gap-6 md:px-4">
                <span
                  className={`w-fit rounded-md px-2.5 py-1 text-xs font-semibold ${
                    n.pinned ? "bg-blue text-white" : "bg-surface text-muted group-hover:bg-white"
                  }`}
                >
                  {n.pinned ? "중요" : n.category}
                </span>
                <span>
                  <span className="block text-[17px] font-semibold group-hover:text-blue">{n.title}</span>
                  <span className="mt-1 line-clamp-1 block text-sm text-muted">{n.body.split("\n")[0]}</span>
                </span>
                <time dateTime={n.published_at} className="tnum text-sm text-subtle md:text-right">
                  {fmt(n.published_at)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
