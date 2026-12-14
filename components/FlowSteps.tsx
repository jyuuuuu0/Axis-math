"use client";

import { motion } from "motion/react";
import { BookOpen, ListChecks, NotebookPen, PencilRuler } from "lucide-react";
import { flow } from "@/lib/data";

const icons = [BookOpen, PencilRuler, NotebookPen, ListChecks];

/** 수업 4단계 — 스크롤하면 연결선이 그어지고 단계가 차례로 나타납니다. */
export default function FlowSteps() {
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 origin-left bg-gradient-to-r from-blue via-blue to-[#8fb0ff] lg:block"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
      />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {flow.map((f, i) => {
          const Icon = icons[i];
          return (
            <motion.li
              key={f.title}
              className="relative flex flex-col items-start lg:items-center lg:text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="relative grid size-20 place-items-center rounded-[26px] bg-white shadow-lift">
                <Icon className="size-8 text-blue" strokeWidth={1.8} />
                <span className="tnum absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-ink text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <p className="mt-6 flex items-center gap-2">
                <span className="text-xl font-bold">{f.title}</span>
                <span className="rounded-md bg-sky px-2 py-0.5 text-xs font-semibold text-blue">{f.time}</span>
              </p>
              <p className="mt-2 max-w-[16rem] leading-relaxed text-muted">{f.body}</p>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
