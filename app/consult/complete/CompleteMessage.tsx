"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { brand } from "@/lib/data";

export default function CompleteMessage() {
  const [info, setInfo] = useState<{ name: string; grade: string } | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("consult:last");
      if (raw) setInfo(JSON.parse(raw));
    } catch {}
  }, []);

  return (
    <section className="container-x grid min-h-[72vh] place-items-center py-16">
      <div className="w-full max-w-xl text-center">
        <div className="relative mx-auto size-20">
          <span className="absolute inset-0 animate-ping rounded-full bg-blue/20 [animation-iteration-count:2]" aria-hidden="true" />
          <svg viewBox="0 0 80 80" className="relative size-20" aria-hidden="true">
            <circle cx="40" cy="40" r="40" fill="#2f5bea" />
            <path
              d="M25 41l10 10 20-22"
              stroke="#fff"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="[stroke-dasharray:48] [stroke-dashoffset:48] animate-[check_0.6s_ease-out_0.25s_forwards]"
            />
          </svg>
        </div>
        <style>{`@keyframes check { to { stroke-dashoffset: 0; } }`}</style>

        <h1 className="mt-8 text-[2rem] font-bold tracking-tight md:text-[2.5rem]">상담 신청이 접수됐어요</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {info ? (
            <>
              <strong className="font-semibold text-ink">{info.name}</strong>님({info.grade})의 신청을 받았습니다.
              <br />
            </>
          ) : null}
          영업일 기준 하루 안에 담당 강사가 전화드릴게요.
        </p>

        <ol className="mt-10 grid gap-3 text-left sm:grid-cols-3">
          {[
            ["접수 완료", "지금", true],
            ["담당 강사 연락", "1일 이내", false],
            ["진단 평가", "토요일 11시", false],
          ].map(([t, d, done], i) => (
            <li key={t as string} className={`rounded-2xl p-5 ${done ? "bg-ink text-white" : "bg-surface"}`}>
              <span className={`tnum text-xs font-bold ${done ? "text-[#8fb0ff]" : "text-blue"}`}>STEP {i + 1}</span>
              <p className="mt-1 font-bold">{t}</p>
              <p className={`mt-0.5 text-sm ${done ? "text-white/65" : "text-muted"}`}>{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-ink px-8 py-4 font-semibold text-white hover:bg-navy">
            홈으로 가기
          </Link>
          <Link href="/classes#timetable" className="rounded-full border border-line px-8 py-4 font-semibold hover:border-ink">
            시간표 미리 보기
          </Link>
        </div>
        <p className="tnum mt-8 text-sm text-muted">
          급한 문의는 {brand.phone}
        </p>
      </div>
    </section>
  );
}
