import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import ConsultCta from "@/components/ConsultCta";
import { courses, days, photos, timetable } from "@/lib/data";

export const metadata: Metadata = { title: "수업 안내" };

const levelStyle = {
  중등부: "bg-[#e6edf8] text-navy border-[#c9d6ee]",
  고등부: "bg-navy text-white border-navy",
  클리닉: "bg-pencil-soft text-ink border-[#f0dc9e]",
} as const;

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        title="수업 안내"
        description="학년별 목표에 맞춰 반을 나눕니다. 모든 반은 정원 8명, 주 2회 정규 수업과 토요 클리닉으로 운영합니다."
        photo={photos.equations}
      />

      {/* 커리큘럼 */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight">학년별 커리큘럼</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {courses.map((c) => (
            <article key={c.title} className="flex flex-col rounded-2xl border border-line p-7 md:p-8">
              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${levelStyle[c.level]}`}
                >
                  {c.level}
                </span>
                <span className="text-sm font-medium text-muted">{c.grade}</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.goal}</p>
              {/* 진행 순서 — 실제 순서가 있는 단계 */}
              <ol className="mt-7 flex flex-wrap items-center gap-y-2 text-sm font-medium">
                {c.steps.map((s, i) => (
                  <li key={s} className="flex items-center">
                    <span className="rounded-lg bg-fog px-3 py-1.5">{s}</span>
                    {i < c.steps.length - 1 && (
                      <svg viewBox="0 0 16 16" className="mx-1.5 size-3.5 text-muted" aria-hidden="true">
                        <path d="M5 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
                      </svg>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      {/* 시간표 */}
      <section className="bg-fog">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">주간 시간표</h2>
              <p className="mt-2 text-muted">2026년 겨울학기 기준 · 반별 정원 8명</p>
            </div>
            <ul className="flex flex-wrap gap-2 text-xs font-semibold" aria-label="범례">
              {(Object.keys(levelStyle) as (keyof typeof levelStyle)[]).map((k) => (
                <li key={k} className={`rounded-full border px-2.5 py-1 ${levelStyle[k]}`}>
                  {k}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="주간 시간표 (가로로 스크롤할 수 있어요)">
            <table className="w-full min-w-[720px] border-collapse text-center text-sm">
              <caption className="sr-only">요일과 시간대별 수업</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="sticky left-0 w-32 bg-white px-4 py-4 text-left font-semibold text-muted">
                    시간
                  </th>
                  {days.map((d) => (
                    <th
                      key={d}
                      scope="col"
                      className={`px-2 py-4 text-[15px] font-bold ${d === "토" ? "text-navy-soft" : ""}`}
                    >
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timetable.map((slot) => (
                  <tr key={slot.time} className="border-b border-line last:border-0">
                    <th
                      scope="row"
                      className="tnum sticky left-0 bg-white px-4 py-3 text-left font-semibold whitespace-nowrap"
                    >
                      {slot.time}
                    </th>
                    {days.map((d) => {
                      const c = slot.classes[d];
                      return (
                        <td key={d} className="h-20 border-l border-line/70 p-1.5 align-middle">
                          {c ? (
                            <span
                              className={`flex h-full flex-col items-center justify-center rounded-lg border px-1 font-semibold ${levelStyle[c.level]}`}
                            >
                              {c.name}
                            </span>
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
          <p className="mt-4 text-sm text-muted md:hidden">표를 좌우로 밀어서 전체 요일을 볼 수 있어요.</p>
        </div>
      </section>

      {/* 안내 */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-24">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[28px]">
          <Image src={photos.student.src} alt={photos.student.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {[
            ["수업 횟수", "주 2회 정규 수업(회당 2시간) + 토요 오답 클리닉"],
            ["반 편성", "진단 평가 결과와 학교 진도를 함께 보고 정합니다"],
            ["교재", "학년별 자체 교재와 학교별 기출 자료를 씁니다"],
            ["수강료", "학년·반에 따라 다르며 상담 때 안내해 드립니다"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-5">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ConsultCta />
    </>
  );
}
