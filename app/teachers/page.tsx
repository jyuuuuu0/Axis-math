import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TeacherAvatar from "@/components/TeacherAvatar";
import ConsultCta from "@/components/ConsultCta";
import { photos, teachers } from "@/lib/data";

export const metadata: Metadata = { title: "강사 소개" };

const hair: ("short" | "long")[] = ["long", "short", "long", "short"];

export default function TeachersPage() {
  return (
    <>
      <PageHeader
        title="강사 소개"
        description="학년별 전담 강사가 한 반을 처음부터 끝까지 맡습니다. 담임처럼 학생의 노트와 성적 흐름을 함께 봅니다."
        photo={photos.board}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((t, i) => (
            <li key={t.name}>
              <article>
                <div className="aspect-[12/13] overflow-hidden rounded-2xl">
                  <TeacherAvatar hue={t.hue} index={i} hair={hair[i]} />
                </div>
                <p className="mt-5 text-sm font-semibold text-navy-soft">{t.role}</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">{t.name}</h2>
                <p className="mt-1 text-[15px] text-muted">{t.grades}</p>
                <blockquote className="mt-5 border-l-2 border-pencil pl-3.5 text-[15px] font-medium leading-relaxed">
                  {t.quote}
                </blockquote>
                <ul className="mt-5 space-y-1.5 border-t border-line pt-5 text-sm text-muted">
                  {t.career.map((c) => (
                    <li key={c} className="flex gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-14 text-sm text-muted">
          강사 이름과 경력은 포트폴리오용 가상 정보이며, 얼굴은 일러스트로 대신했습니다.
        </p>
      </section>

      <ConsultCta />
    </>
  );
}
