import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CalendarCheck,
  ChartColumn,
  Check,
  GraduationCap,
  NotebookPen,
  Quote,
  Target,
} from "lucide-react";
import { brand, courses, facilities, sampleReviews, strengths, teachers } from "@/lib/data";
import { formatDate, getNotices } from "@/lib/notices";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/motion/Marquee";
import Reveal from "@/components/motion/Reveal";
import ConsultCta from "@/components/ConsultCta";
import ReportCard from "@/components/ReportCard";
import FlowSteps from "@/components/FlowSteps";
import Faq from "@/components/Faq";
import TeacherCard from "@/components/TeacherCard";
import { SectionHead } from "@/components/Section";

export const revalidate = 60;

const strengthIcons = { notebook: NotebookPen, calendar: CalendarCheck, chart: ChartColumn };
const courseIcons = [BookOpen, BookMarked, Target, GraduationCap];

export default async function Home() {
  const notices = (await getNotices()).slice(0, 4);

  return (
    <>
      <Hero />
      <Marquee />

      {/* ───────── 원칙 ───────── */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            title={
              <>
                AXIS가 지키는
                <br className="md:hidden" /> 세 가지 원칙
              </>
            }
            description="많이 가르치는 것보다, 배운 것을 혼자 풀 수 있게 만드는 데 시간을 씁니다."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {strengths.map((s, i) => {
            const Icon = strengthIcons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.12} as="article">
                <div className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lift">
                  <span className="pointer-events-none absolute -right-6 -top-6 select-none text-[9rem] font-extrabold leading-none text-surface transition-colors group-hover:text-sky" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="relative grid size-16 place-items-center rounded-[20px] bg-ink text-white transition-colors group-hover:bg-blue">
                    <Icon className="size-7" strokeWidth={1.8} />
                  </span>
                  <p className="relative mt-8 text-sm font-semibold text-blue">{s.meta}</p>
                  <h3 className="relative mt-1.5 text-[1.4rem] font-bold tracking-tight">{s.title}</h3>
                  <p className="relative mt-3 leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ───────── 리포트 ───────── */}
      <section className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
        <div className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-blue/25 blur-[120px]" aria-hidden="true" />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <SectionHead
              tone="light"
              title={
                <>
                  감이 아니라
                  <br />
                  숫자로 보여드립니다
                </>
              }
              description="매달 첫 주, 단원별 정답률과 과제·출석 기록, 담당 강사의 코멘트를 정리한 리포트를 학부모님께 보내드립니다."
            />
            <ul className="mt-10 space-y-4">
              {["단원별 정답률로 약한 부분을 바로 확인", "과제 제출률과 출석을 한눈에", "다음 달 학습 계획과 클리닉 일정 안내"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[17px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-blue">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <ReportCard />
          </Reveal>
        </div>
      </section>

      {/* ───────── 수업 흐름 ───────── */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHead align="center" title="수업은 이렇게 흘러갑니다" description="모든 반이 같은 순서로, 한 번에 110분 수업합니다." />
          </Reveal>
          <div className="mt-16">
            <FlowSteps />
          </div>
        </div>
      </section>

      {/* ───────── 프로그램 ───────── */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            title="학년별 프로그램"
            description="진단 평가 결과와 학교 진도를 함께 보고 반을 정합니다."
            action={
              <Link href="/classes" className="inline-flex items-center gap-1.5 font-semibold text-blue hover:text-ink">
                전체 커리큘럼 보기 <ArrowRight className="size-4" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c, i) => {
            const Icon = courseIcons[i];
            return (
              <Reveal key={c.id} delay={i * 0.08}>
                <Link
                  href={`/classes#${c.id}`}
                  className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lift"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-sky text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                      <Icon className="size-7" strokeWidth={1.8} />
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.level === "고등부" ? "bg-ink text-white" : "bg-surface text-muted"}`}>
                      {c.grade}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold tracking-tight">{c.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{c.goal}</p>
                  <p className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                    <span className="tnum font-medium text-muted">{c.schedule}</span>
                    <ArrowRight className="size-4 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-blue" />
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ───────── 강사진 ───────── */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHead
              title="학년별 전담 강사"
              description="한 반을 처음부터 끝까지 한 강사가 맡습니다."
              action={
                <Link href="/teachers" className="inline-flex items-center gap-1.5 font-semibold text-blue hover:text-ink">
                  강사 소개 자세히 <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {teachers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <TeacherCard teacher={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 시설 ───────── */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead title="공부에만 집중하는 공간" description="소형 강의실과 재원생 전용 자습실을 갖추고 있습니다." />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {facilities.map((f, i) => (
            <Reveal
              key={f.name}
              delay={i * 0.08}
              as="figure"
              className={`group relative isolate overflow-hidden rounded-[24px] ${
                i === 0 ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto" : i === 1 ? "aspect-[4/3] md:col-span-2 md:aspect-[2/1]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={f.photo.src}
                alt={f.photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xl font-bold">{f.name}</p>
                <p className="mt-1 text-[15px] text-white/75">{f.body}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── 예시 후기 ───────── */}
      <section className="container-x pb-20 md:pb-28">
        <Reveal>
          <SectionHead
            title="수강 후기"
            action={<span className="w-fit rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-muted">예시 후기</span>}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr]">
          {sampleReviews.map((r, i) => (
            <Reveal
              key={r.who}
              delay={i * 0.1}
              as="figure"
              className={`flex flex-col justify-between rounded-[28px] p-8 ${i === 0 ? "bg-ink text-white" : "border border-line bg-white"}`}
            >
              <Quote className={`size-8 ${i === 0 ? "text-[#8fb0ff]" : "text-blue"}`} strokeWidth={1.8} />
              <blockquote className={`mt-6 leading-relaxed ${i === 0 ? "text-xl font-medium" : "text-[17px]"}`}>{r.body}</blockquote>
              <figcaption className={`mt-8 text-sm font-medium ${i === 0 ? "text-white/60" : "text-muted"}`}>{r.who}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── 공지 + FAQ ───────── */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="flex items-end justify-between">
              <h2 className="text-[1.75rem] font-bold tracking-tight">공지사항</h2>
              <Link href="/notices" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue hover:text-ink">
                전체 보기 <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {notices.map((n) => (
                <li key={n.id}>
                  <Link href={`/notices/${n.id}`} className="group flex items-center gap-4 py-5">
                    <span className={`w-12 shrink-0 rounded-md py-1 text-center text-xs font-semibold ${n.pinned ? "bg-blue text-white" : "bg-surface text-muted"}`}>
                      {n.pinned ? "중요" : n.category}
                    </span>
                    <span className="flex-1 truncate font-medium group-hover:text-blue">{n.title}</span>
                    <time className="tnum hidden text-sm text-subtle sm:block" dateTime={n.published_at}>
                      {formatDate(n.published_at)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[1.75rem] font-bold tracking-tight">자주 묻는 질문</h2>
            <div className="mt-6">
              <Faq />
            </div>
            <p className="mt-6 text-[15px] text-muted">
              더 궁금한 점은{" "}
              <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum font-semibold text-ink underline underline-offset-4">
                {brand.phone}
              </a>
              로 문의해 주세요.
            </p>
          </Reveal>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
