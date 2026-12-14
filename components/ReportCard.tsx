"use client";

import { motion } from "motion/react";
import { sampleReport } from "@/lib/data";
import CountUp from "./motion/CountUp";

/** 월간 학부모 리포트 화면 예시 (가상 데이터) */
export default function ReportCard() {
  const r = sampleReport;
  const avg = Math.round(r.units.reduce((a, u) => a + u.rate, 0) / r.units.length);
  return (
    <figure className="rounded-[28px] bg-white p-6 text-ink shadow-lift md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-blue">{r.month} 학습 리포트</p>
          <p className="mt-1 text-xl font-bold">
            {r.student} <span className="text-base font-medium text-muted">· {r.grade} 공통수학</span>
          </p>
        </div>
        <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">화면 예시</span>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
        {([
          ["평균 정답률", avg],
          ["과제 제출", r.homework],
          ["출석", r.attendance],
        ] as const).map(([k, v], i) => (
          <div key={k} className="rounded-2xl bg-surface px-2 py-4">
            <dt className="text-xs font-medium text-muted">{k}</dt>
            <dd className="mt-1 text-2xl font-bold tracking-tight">
              <CountUp to={v} delay={0.2 + i * 0.1} />%
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-7 text-sm font-semibold">단원별 정답률</p>
      <ul className="mt-3 space-y-3">
        {r.units.map((u, i) => (
          <li key={u.name} className="grid grid-cols-[6.5rem_1fr_2.75rem] items-center gap-3 text-sm">
            <span className="truncate text-muted">{u.name}</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-surface">
              <motion.span
                className={`block h-full rounded-full ${u.rate < 75 ? "bg-[#f08a4b]" : "bg-blue"}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${u.rate}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </span>
            <span className={`tnum text-right font-semibold ${u.rate < 75 ? "text-[#d0612a]" : ""}`}>{u.rate}%</span>
          </li>
        ))}
      </ul>

      <blockquote className="mt-7 rounded-2xl border border-line p-4 text-[15px] leading-relaxed">
        <p className="mb-1.5 text-xs font-semibold text-muted">담당 강사 코멘트</p>
        {r.comment}
      </blockquote>
    </figure>
  );
}
