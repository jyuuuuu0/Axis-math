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
    <section className="grid-paper grid min-h-[70vh] place-items-center px-5 py-16">
      <div className="w-full max-w-lg rounded-[28px] border border-line bg-white p-8 text-center shadow-[0_30px_60px_-40px_rgb(14_27_54/0.35)] md:p-12">
        <svg viewBox="0 0 64 64" className="mx-auto size-16" aria-hidden="true">
          <circle cx="32" cy="32" r="32" fill="#1b2f5c" />
          <path
            d="M20 33l8 8 16-17"
            stroke="#f2c14e"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="[stroke-dasharray:40] [stroke-dashoffset:40] animate-[check_0.6s_ease-out_0.2s_forwards]"
          />
        </svg>
        <style>{`@keyframes check { to { stroke-dashoffset: 0; } }`}</style>

        <h1 className="mt-7 text-3xl font-bold tracking-tight">상담 신청이 접수됐어요</h1>
        <p className="mt-3 leading-relaxed text-muted">
          {info ? (
            <>
              <strong className="font-semibold text-ink">{info.name}</strong>님({info.grade})의 신청을 받았습니다.
              <br />
            </>
          ) : null}
          영업일 기준 하루 안에 담당 강사가 전화드립니다.
        </p>

        <dl className="mt-8 divide-y divide-line rounded-2xl bg-fog px-5 text-left text-[15px]">
          <div className="flex justify-between gap-4 py-3.5">
            <dt className="text-muted">다음 단계</dt>
            <dd className="font-medium">진단 평가 일정 안내</dd>
          </div>
          <div className="flex justify-between gap-4 py-3.5">
            <dt className="text-muted">문의 전화</dt>
            <dd className="tnum font-medium">{brand.phone}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="flex-1 rounded-full bg-navy py-3.5 font-semibold text-white hover:bg-ink">
            홈으로 가기
          </Link>
          <Link href="/classes" className="flex-1 rounded-full border border-line py-3.5 font-semibold hover:border-navy">
            시간표 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
