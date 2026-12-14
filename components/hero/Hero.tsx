"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import HeroGraph from "./HeroGraph";
import CountUp from "../motion/CountUp";

const lines = ["풀이에는", "기준선이", "있습니다."];
const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* 은은한 빛 */}
      <div className="absolute -left-40 top-1/3 -z-10 size-[34rem] rounded-full bg-blue/30 blur-[140px]" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-[#5b7cff]/20 blur-[120px]" aria-hidden="true" />

      <div className="container-x grid min-h-[calc(100svh-72px)] items-center gap-10 py-14 lg:grid-cols-[1fr_1.05fr] lg:py-10">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Link
              href="/notices/winter-intensive-2027"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-sm font-medium text-white/85 backdrop-blur transition-colors hover:bg-white/10"
            >
              <span className="relative flex size-2.5 items-center justify-center rounded-full bg-[#8fb0ff]">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#8fb0ff]" />
              </span>
              <span className="rounded-full bg-blue px-2.5 py-0.5 text-xs font-semibold text-white">모집 중</span>
              겨울방학 특강 12월 29일 개강
            </Link>
          </motion.div>

          <h1 className="mt-8 text-[3.1rem] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[4.2rem] lg:text-[5.4rem]">
            {lines.map((line, i) => (
              <span key={line} className="relative block overflow-hidden pb-[0.16em] -mb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease }}
                >
                  {line}
                </motion.span>
                {/* '기준선'을 실제 선으로 긋기 */}
                {i === 1 && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute bottom-[0.02em] left-[0.02em] h-[0.08em] w-[3.8em] origin-left rounded-full bg-gradient-to-r from-blue to-[#8fb0ff]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.0, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
                  />
                )}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-[30rem] text-lg leading-relaxed text-white/70"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease }}
          >
            한 반 8명. 개념을 설명하는 첫 줄부터 실전 답안의 마지막 줄까지, 담당 강사가 직접 확인하는 중·고등 수학 학원입니다.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease }}
          >
            <Link
              href="/consult"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-ink transition-colors hover:bg-sky"
            >
              무료 진단 평가 신청
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/classes"
              className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition-colors hover:border-white/60"
            >
              수업·시간표 보기
            </Link>
          </motion.div>

          <motion.dl
            className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/12 pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            {[
              { k: "반 정원", v: 8, u: "명" },
              { k: "정규 수업", v: 110, u: "분" },
              { k: "연간 리포트", v: 12, u: "회" },
            ].map((s, i) => (
              <div key={s.k} className={i > 0 ? "border-l border-white/12 pl-5" : ""}>
                <dt className="text-[13px] font-medium text-white/55">{s.k}</dt>
                <dd className="mt-1 text-[2rem] font-bold tracking-tight">
                  <CountUp to={s.v} delay={1.2 + i * 0.1} />
                  <span className="ml-0.5 text-base font-semibold text-white/70">{s.u}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative">
          <HeroGraph />
        </div>
      </div>

      {/* 스크롤 안내 */}
      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        aria-hidden="true"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-white/70"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
