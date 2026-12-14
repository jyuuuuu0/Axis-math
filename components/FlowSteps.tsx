"use client";

import { motion } from "motion/react";
import { flow } from "@/lib/data";

/** 수업 4단계 — 스크롤하면 연결선이 그어지고 단계가 차례로 나타납니다. */
export default function FlowSteps() {
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        className="absolute left-0 right-0 top-[1.4rem] hidden h-px origin-left bg-ink/20 lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
      />
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {flow.map((f, i) => (
          <motion.li
            key={f.title}
            className="relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="tnum relative grid size-11 place-items-center rounded-full bg-ink text-[15px] font-bold text-white ring-8 ring-surface">
              {i + 1}
            </span>
            <p className="mt-7 flex items-baseline gap-2.5">
              <span className="text-[1.4rem] font-bold tracking-tight">{f.title}</span>
              <span className="tnum text-sm font-semibold text-blue">{f.time}</span>
            </p>
            <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
