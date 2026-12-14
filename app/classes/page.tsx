import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ConsultCta from "@/components/ConsultCta";
import Timetable from "@/components/Timetable";
import Faq from "@/components/Faq";
import { SectionHead } from "@/components/Section";
import { courses, photos } from "@/lib/data";
import Reveal from "@/components/motion/Reveal";
import { BookMarked, BookOpen, Clock, GraduationCap, Target } from "lucide-react";

export const metadata: Metadata = { title: "수업 안내" };

const courseIcons = [BookOpen, BookMarked, Target, GraduationCap];

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        crumb="수업 안내"
        title="수업 안내"
        description="학년별 목표에 맞춰 반을 나눕니다. 모든 반은 정원 8명, 주 2회 정규 수업과 토요 클리닉으로 운영합니다."
        photo={photos.classroom}
      />

      {/* 과정 바로가기 */}
      <nav aria-label="과정 바로가기" className="container-x mt-10">
        <ul className="flex gap-2 overflow-x-auto pb-1">
          {courses.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="block rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-ink"
              >
                {c.grade} {c.title}
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <a href="#timetable" className="block rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white">
              주간 시간표
            </a>
          </li>
        </ul>
      </nav>

      {/* 커리큘럼 */}
      <section className="container-x py-14 md:py-20">
        <div className="space-y-6">
          {courses.map((c, i) => {
            const Icon = courseIcons[i];
            return (
            <Reveal
              key={c.id}
              as="article"
              className="grid scroll-mt-28 overflow-hidden rounded-[32px] border border-line bg-white md:grid-cols-[0.62fr_1.38fr]"
            >
              <div id={c.id} className={`relative isolate flex min-h-52 flex-col justify-between overflow-hidden p-7 text-white ${c.level === "고등부" ? "bg-ink" : "bg-navy"}`}>
                <Icon className="absolute -bottom-8 -right-8 -z-10 size-48 text-white/[0.07]" strokeWidth={1.2} />
                <span className="w-fit rounded-full bg-white/12 px-3 py-1 text-xs font-semibold">{c.level}</span>
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl bg-white/10 backdrop-blur">
                    <Icon className="size-7" strokeWidth={1.8} />
                  </span>
                  <p className="tnum mt-5 text-3xl font-bold tracking-tight">{c.grade}</p>
                </div>
              </div>
              <div className="p-7 md:p-10">
                <h2 className="text-[1.75rem] font-bold tracking-tight">{c.title}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">{c.goal}</p>
                <p className="tnum mt-5 inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-semibold">
                  <Clock className="size-4 text-blue" />
                  {c.schedule}
                </p>
                <ol className="mt-8 grid gap-3 sm:grid-cols-3">
                  {c.plan.map((p, j) => (
                    <li key={p.term} className="relative rounded-2xl bg-surface p-5">
                      <span className="tnum text-xs font-bold text-blue">0{j + 1}</span>
                      <p className="mt-1 font-bold">{p.term}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.content}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            );
          })}
        </div>
      </section>

      {/* 시간표 */}
      <section id="timetable" className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHead
            title="주간 시간표"
            description="2026년 겨울학기 기준입니다. 과정을 고르면 해당 수업만 강조해서 보여드려요."
          />
          <div className="mt-10">
            <Timetable />
          </div>
        </div>
      </section>

      {/* 수강 안내 + FAQ */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-[1.75rem] font-bold tracking-tight">수강 안내</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {[
                ["수업 횟수", "주 2회 정규 수업(회당 110분) + 토요 오답 클리닉"],
                ["반 편성", "진단 평가 결과와 학교 진도를 함께 보고 정합니다"],
                ["교재", "학년별 자체 교재와 학교별 기출 자료"],
                ["보강", "같은 진도의 다른 시간대 또는 토요 클리닉에서 1:1"],
                ["수강료", "학년·반에 따라 다르며 상담 때 안내해 드립니다"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-5">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="leading-relaxed text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-[1.75rem] font-bold tracking-tight">자주 묻는 질문</h2>
            <div className="mt-6">
              <Faq />
            </div>
          </div>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
