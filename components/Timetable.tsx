"use client";

import { useState } from "react";
import { days, timetable, type Level } from "@/lib/data";

const levelStyle: Record<Level, string> = {
  중등부: "bg-sky text-blue",
  고등부: "bg-ink text-white",
  클리닉: "bg-[#fff1e6] text-[#b4531c]",
};

const filters = ["전체", "중등부", "고등부", "클리닉"] as const;

export default function Timetable() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("전체");

  return (
    <div>
      <div role="group" aria-label="과정별 보기" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {f}
          </button>
        ))}
      </div>

      <div
        className="mt-6 overflow-x-auto rounded-[24px] border border-line bg-white shadow-soft"
        tabIndex={0}
        role="region"
        aria-label="주간 시간표, 가로로 스크롤할 수 있어요"
      >
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <caption className="sr-only">요일과 시간대별 수업 시간표</caption>
          <thead>
            <tr className="bg-surface">
              <th scope="col" className="sticky left-0 z-10 w-36 bg-surface px-5 py-4 text-left text-[13px] font-semibold text-muted">
                시간
              </th>
              {days.map((d) => (
                <th key={d} scope="col" className={`px-2 py-4 text-center text-[15px] font-bold ${d === "토" ? "text-blue" : ""}`}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timetable.map((slot) => (
              <tr key={slot.time} className="border-t border-line">
                <th scope="row" className="tnum sticky left-0 z-10 bg-white px-5 py-3 text-left font-semibold whitespace-nowrap">
                  {slot.time}
                </th>
                {days.map((d) => {
                  const c = slot.classes[d];
                  const visible = c && (filter === "전체" || c.level === filter);
                  return (
                    <td key={d} className="h-24 border-l border-line p-2 align-middle">
                      {c ? (
                        <div
                          className={`flex h-full flex-col justify-center rounded-xl px-3 transition-opacity duration-300 ${levelStyle[c.level]} ${
                            visible ? "" : "opacity-15"
                          }`}
                        >
                          <span className="font-bold">{c.name}</span>
                          <span className="mt-0.5 text-xs opacity-70">{c.room}강의실</span>
                        </div>
                      ) : (
                        <span className="sr-only">수업 없음</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted md:hidden">표를 좌우로 밀어 전체 요일을 볼 수 있어요.</p>
    </div>
  );
}
