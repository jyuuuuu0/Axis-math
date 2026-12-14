import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import ConsultCta from "@/components/ConsultCta";
import { TeacherPhoto } from "@/components/TeacherCard";
import Reveal from "@/components/motion/Reveal";
import { CalendarCheck, MessageCircle, UserCheck } from "lucide-react";
import { SectionHead } from "@/components/Section";
import { photos, teachers } from "@/lib/data";

export const metadata: Metadata = { title: "강사 소개" };

const principles = [
  { icon: UserCheck, title: "담임제", body: "한 반을 개강부터 시험까지 한 강사가 맡아 학생의 노트와 성적 흐름을 끝까지 봅니다." },
  { icon: CalendarCheck, title: "주간 강사 회의", body: "매주 금요일, 반별 진도와 클리닉 대상 학생을 강사진이 함께 점검합니다." },
  { icon: MessageCircle, title: "학부모 소통", body: "월간 리포트 외에도 시험 전후로 담당 강사가 직접 연락드립니다." },
];

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        crumb="강사 소개"
        title="강사 소개"
        description="학년별 전담 강사가 한 반을 처음부터 끝까지 맡습니다. 담임처럼 학생의 노트와 성적 흐름을 함께 봅니다."
        photo={photos.integral}
      />

      <section className="container-x py-16 md:py-24">
        <div className="space-y-6">
          {teachers.map((t, i) => (
            <Reveal
              key={t.name}
              as="article"
              className="grid gap-8 rounded-[32px] border border-line p-5 md:grid-cols-[17rem_1fr] md:gap-12 md:p-6 md:pr-10"
            >
              <div className="max-w-[17rem]">
                <TeacherPhoto teacher={t} sizes="272px" priority={i < 2} />
              </div>
              <div className="flex flex-col py-2 md:py-4">
                <p className="text-sm font-semibold text-blue">{t.role}</p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight">{t.name}</h2>
                <blockquote className="mt-5 text-xl font-medium leading-snug text-ink md:text-2xl">“{t.quote}”</blockquote>

                <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-[13px] font-semibold text-subtle">담당 과목</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {t.subjects.map((s) => (
                        <span key={s} className="rounded-full bg-sky px-2.5 py-1 text-[13px] font-semibold text-blue">
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold text-subtle">담당 반</dt>
                    <dd className="mt-2 space-y-1 text-[15px] font-medium">
                      {t.classes.map((c) => (
                        <p key={c}>{c}</p>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold text-subtle">약력</dt>
                    <dd className="mt-2 space-y-1 text-[15px] text-muted">
                      {t.career.map((c) => (
                        <p key={c}>{c}</p>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead title="강사진은 이렇게 일합니다" description="강사 한 명의 실력보다, 같은 기준으로 모든 반을 운영하는 것이 더 중요하다고 생각합니다." />
            <ul className="mt-10 space-y-3">
              {principles.map((p) => (
                <li key={p.title} className="flex gap-5 rounded-[22px] bg-white p-6 shadow-soft">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky text-blue">
                    <p.icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-lg font-bold">{p.title}</p>
                    <p className="mt-1 leading-relaxed text-muted">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Image src={photos.writing.src} alt={photos.writing.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <div className="pt-20 md:pt-28">
        <ConsultCta />
      </div>
    </>
  );
}
