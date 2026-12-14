"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { photos } from "@/lib/data";
import CountUp from "../motion/CountUp";

const slides = [
  { photo: photos.heroMain, caption: "한 반 8명, 강사가 노트까지 확인합니다" },
  { photo: photos.library, caption: "재원생 전용 자습실, 평일 22시까지" },
  { photo: photos.writing, caption: "틀린 문제는 토요 클리닉에서 다시" },
];
const INTERVAL = 6000;
const lines = ["풀이에는", "기준선이", "있습니다."];
const ease = [0.2, 0.7, 0.2, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [reduce, index]);

  return (
    <section className="relative isolate -mt-[72px] flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      {/* 배경 사진 — 천천히 확대되며 교차 */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: INTERVAL / 1000 + 1.4, ease: "linear" }}
          >
            <Image src={slides[index].photo.src} alt="" fill priority={index === 0} sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(10_26_63/0.92)_0%,rgb(10_26_63/0.72)_42%,rgb(10_26_63/0.25)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />

      <div className="container-x flex flex-1 flex-col justify-center pb-10 pt-[calc(72px+3rem)]">
        <motion.p
          className="text-[15px] font-semibold tracking-wide text-white/70"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease }}
        >
          중·고등 수학 소수 정예
        </motion.p>

        <h1 className="mt-5 text-[3.4rem] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-[5rem] lg:text-[7rem]">
          {lines.map((line, i) => (
            <span key={line} className="relative -mb-[0.08em] block overflow-hidden pb-[0.12em]">
              <motion.span
                className="block"
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.45 + i * 0.13, duration: 1, ease }}
              >
                {line}
              </motion.span>
              {i === 1 && (
                <motion.span
                  aria-hidden="true"
                  className="absolute bottom-[0.02em] left-[0.03em] h-[0.06em] w-[3.28em] origin-left bg-white"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.35, duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                />
              )}
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-md text-lg leading-relaxed text-white/75 md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease }}
        >
          개념의 첫 줄부터 답안의 마지막 줄까지,
          <br className="hidden sm:block" /> 담당 강사가 직접 확인합니다.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8, ease }}
        >
          <Link
            href="/consult"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[17px] font-semibold text-ink transition-colors hover:bg-sky"
          >
            무료 진단 평가 신청
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/classes"
            className="rounded-full border border-white/30 px-8 py-4 text-[17px] font-semibold backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
          >
            수업·시간표 보기
          </Link>
        </motion.div>
      </div>

      {/* 하단 정보 바 */}
      <motion.div className="border-t border-white/15" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.8 }}>
        <div className="container-x grid gap-6 py-6 md:grid-cols-[1fr_auto] md:items-center">
          <dl className="grid grid-cols-3 gap-6 md:max-w-xl">
            {[
              { k: "반 정원", v: 8, u: "명" },
              { k: "정규 수업", v: 110, u: "분" },
              { k: "연간 리포트", v: 12, u: "회" },
            ].map((s, i) => (
              <div key={s.k}>
                <dt className="text-[13px] text-white/55">{s.k}</dt>
                <dd className="mt-0.5 text-2xl font-bold tracking-tight md:text-[1.75rem]">
                  <CountUp to={s.v} delay={1.7 + i * 0.1} />
                  <span className="ml-0.5 text-sm font-semibold text-white/70">{s.u}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center gap-5">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                className="hidden text-[15px] text-white/80 lg:block"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
              >
                {slides[index].caption}
              </motion.p>
            </AnimatePresence>
            <div className="flex gap-2" role="group" aria-label="배경 사진 선택">
              {slides.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={i === index}
                  aria-label={`${i + 1}번째 사진: ${s.caption}`}
                  onClick={() => setIndex(i)}
                  className="relative h-6 w-12"
                >
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
                    {i === index && (
                      <motion.span
                        key={index}
                        className="absolute inset-y-0 left-0 bg-white"
                        initial={{ width: reduce ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
