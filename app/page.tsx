import Image from "next/image";
import Link from "next/link";
import { brand, courses, facilities, flow, photos, sampleReviews, strengths, teachers } from "@/lib/data";
import { formatDate, getNotices } from "@/lib/notices";
import ConsultCta from "@/components/ConsultCta";
import ReportCard from "@/components/ReportCard";
import Faq from "@/components/Faq";
import TeacherCard from "@/components/TeacherCard";
import { ArrowIcon, SectionHead } from "@/components/Section";

export const revalidate = 60;

export default async function Home() {
  const notices = (await getNotices()).slice(0, 4);

  return (
    <>
      {/* ───────── 히어로 ───────── */}
      <section className="container-x pb-20 pt-8 md:pb-28 md:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
          <div>
            <Link
              href="/notices/winter-intensive-2027"
              className="rise rise-1 inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium shadow-soft transition-colors hover:border-blue/40"
            >
              <span className="rounded-full bg-blue px-2.5 py-1 text-xs font-semibold text-white">모집 중</span>
              2027 겨울방학 특강 · 12월 29일 개강
              <ArrowIcon className="size-3.5 text-muted" />
            </Link>

            <h1 className="rise rise-2 mt-7 text-[2.75rem] font-extrabold leading-[1.12] tracking-[-0.035em] md:text-[4rem]">
              풀이에는
              <br />
              기준선이 있습니다
            </h1>
            <p className="rise rise-3 mt-6 max-w-[30rem] text-lg leading-relaxed text-muted">
              한 반 8명. 개념을 설명하는 첫 줄부터 실전 답안의 마지막 줄까지, 담당 강사가 직접 확인하는 중·고등 수학 학원입니다.
            </p>

            <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
              <Link
                href="/consult"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-white transition-colors hover:bg-navy"
              >
                무료 진단 평가 신청
                <ArrowIcon />
              </Link>
              <Link
                href="/classes"
                className="rounded-full border border-line bg-white px-7 py-4 font-semibold transition-colors hover:border-ink"
              >
                수업·시간표 보기
              </Link>
            </div>

            <dl className="rise rise-4 mt-12 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6">
              {[
                ["반 정원", "8", "명"],
                ["주간 수업", "2+1", "회"],
                ["학부모 리포트", "매월", ""],
              ].map(([k, v, unit]) => (
                <div key={k} className="px-4 first:pl-0">
                  <dt className="text-[13px] font-medium text-muted">{k}</dt>
                  <dd className="tnum mt-1 text-[1.75rem] font-bold tracking-tight">
                    {v}
                    <span className="ml-0.5 text-base font-semibold">{unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 사진 구성 */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] sm:aspect-[5/5.2]">
              <Image src={photos.heroMain.src} alt={photos.heroMain.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
            </div>

            <div className="absolute -left-4 top-8 hidden w-44 overflow-hidden rounded-[22px] border-4 border-white shadow-lift sm:block md:-left-10">
              <div className="relative aspect-square">
                <Image src={photos.equations.src} alt={photos.equations.alt} fill sizes="176px" className="object-cover" />
              </div>
            </div>

            <div className="absolute -bottom-8 right-4 w-[17.5rem] rounded-[22px] bg-white p-5 shadow-lift md:-right-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">오늘 고1 내신반</p>
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#1a9a5c]">
                  <span className="size-1.5 rounded-full bg-[#1a9a5c]" aria-hidden="true" />
                  수업 중
                </span>
              </div>
              <p className="mt-3 text-[13px] text-muted">풀이 노트 확인</p>
              <div className="mt-1.5 flex items-center gap-3">
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface">
                  <span className="block h-full w-[87.5%] rounded-full bg-blue" />
                </span>
                <span className="tnum text-sm font-bold">7/8</span>
              </div>
              <div className="mt-4 flex -space-x-2" aria-hidden="true">
                {["김", "이", "박", "최", "정", "강", "윤"].map((n, i) => (
                  <span
                    key={i}
                    className="grid size-7 place-items-center rounded-full border-2 border-white bg-sky text-[11px] font-bold text-navy"
                  >
                    {n}
                  </span>
                ))}
                <span className="grid size-7 place-items-center rounded-full border-2 border-dashed border-line bg-white text-[11px] text-subtle">
                  +1
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 강점 ───────── */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHead
            title={
              <>
                AXIS가 지키는
                <br className="md:hidden" /> 세 가지 원칙
              </>
            }
            description="많이 가르치는 것보다, 배운 것을 혼자 풀 수 있게 만드는 데 시간을 씁니다."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {strengths.map((s) => (
              <article key={s.title} className="group overflow-hidden rounded-[28px] bg-white shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-semibold backdrop-blur">
                    {s.meta}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 리포트 ───────── */}
      <section className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
        <div className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-blue/25 blur-[120px]" aria-hidden="true" />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <SectionHead
              tone="light"
              title={
                <>
                  감이 아니라
                  <br />
                  숫자로 보여드립니다
                </>
              }
              description="매달 첫 주, 단원별 정답률과 과제·출석 기록, 담당 강사의 코멘트를 정리한 리포트를 학부모님께 보내드립니다. 약한 단원은 그 주 클리닉 계획까지 함께 적습니다."
            />
            <ul className="mt-10 space-y-4">
              {[
                "단원별 정답률로 약한 부분을 바로 확인",
                "과제 제출률과 출석을 한눈에",
                "다음 달 학습 계획과 클리닉 일정 안내",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[17px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-blue" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="size-3.5"><path d="M4 8.5l2.5 2.5L12 5.5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ReportCard />
        </div>
      </section>

      {/* ───────── 수업 흐름 ───────── */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[32px]">
              <Image src={photos.board.src} alt={photos.board.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-[22px] bg-white/95 p-5 shadow-lift backdrop-blur md:left-auto md:w-72">
              <p className="text-sm text-muted">한 번의 정규 수업</p>
              <p className="tnum mt-1 text-3xl font-bold tracking-tight">
                110<span className="text-lg font-semibold">분</span>
              </p>
              <p className="mt-1 text-sm text-muted">개념 40 · 풀이 50 · 노트 확인 20</p>
            </div>
          </div>

          <div>
            <SectionHead title="수업은 이렇게 흘러갑니다" description="모든 반이 같은 순서로 수업합니다. 학생이 다음에 무엇을 할지 늘 알 수 있게요." />
            <ol className="mt-10">
              {flow.map((f, i) => (
                <li key={f.title} className="relative grid grid-cols-[3rem_1fr] gap-5 pb-8 last:pb-0">
                  {i < flow.length - 1 && <span className="absolute left-6 top-12 bottom-0 w-px bg-line" aria-hidden="true" />}
                  <span className="tnum grid size-12 place-items-center rounded-2xl bg-sky text-lg font-bold text-blue">{i + 1}</span>
                  <div className="pt-1">
                    <p className="flex items-center gap-2.5">
                      <span className="text-lg font-bold">{f.title}</span>
                      <span className="rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-muted">{f.time}</span>
                    </p>
                    <p className="mt-1.5 leading-relaxed text-muted">{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────── 프로그램 ───────── */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHead
            title="학년별 프로그램"
            description="진단 평가 결과와 학교 진도를 함께 보고 반을 정합니다."
            action={
              <Link href="/classes" className="inline-flex items-center gap-1.5 font-semibold text-blue hover:text-ink">
                전체 커리큘럼 보기 <ArrowIcon />
              </Link>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <Link
                key={c.id}
                href={`/classes#${c.id}`}
                className="group flex flex-col rounded-[24px] border border-line bg-white p-7 transition-all hover:-translate-y-1 hover:border-transparent hover:shadow-lift"
              >
                <span
                  className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${
                    c.level === "고등부" ? "bg-ink text-white" : "bg-sky text-blue"
                  }`}
                >
                  {c.level} · {c.grade}
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{c.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{c.goal}</p>
                <p className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                  <span className="tnum font-medium text-muted">{c.schedule}</span>
                  <ArrowIcon className="size-4 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-blue" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 강사진 ───────── */}
      <section className="container-x py-20 md:py-28">
        <SectionHead
          title="학년별 전담 강사"
          description="한 반을 처음부터 끝까지 한 강사가 맡습니다."
          action={
            <Link href="/teachers" className="inline-flex items-center gap-1.5 font-semibold text-blue hover:text-ink">
              강사 소개 자세히 <ArrowIcon />
            </Link>
          }
        />
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {teachers.map((t, i) => (
            <TeacherCard key={t.name} teacher={t} index={i} />
          ))}
        </div>
      </section>

      {/* ───────── 시설 ───────── */}
      <section className="bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHead title="공부에만 집중하는 공간" description="소형 강의실과 재원생 전용 자습실을 갖추고 있습니다." />
          <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {facilities.map((f, i) => (
              <figure
                key={f.name}
                className={`group relative isolate overflow-hidden rounded-[24px] ${
                  i === 0 ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto" : i === 1 ? "aspect-[4/3] md:col-span-2 md:aspect-[2/1]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={f.photo.src}
                  alt={f.photo.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xl font-bold">{f.name}</p>
                  <p className="mt-1 text-[15px] text-white/75">{f.body}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 예시 후기 ───────── */}
      <section className="container-x py-20 md:py-28">
        <SectionHead
          title="수강 후기"
          action={
            <span className="w-fit rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-muted">
              예시 후기
            </span>
          }
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_1fr_1fr]">
          {sampleReviews.map((r, i) => (
            <figure
              key={r.who}
              className={`flex flex-col justify-between rounded-[28px] p-8 ${i === 0 ? "bg-ink text-white" : "border border-line bg-white"}`}
            >
              <svg viewBox="0 0 32 24" className={`h-6 w-8 ${i === 0 ? "text-[#8fb0ff]" : "text-blue"}`} aria-hidden="true">
                <path fill="currentColor" d="M0 24V13.5C0 5.8 4 1.3 11.6 0l1.3 3.3C8.6 4.6 6.6 7.4 6.4 11H12v13zm19 0V13.5C19 5.8 23 1.3 30.6 0l1.3 3.3c-4.3 1.3-6.3 4.1-6.5 7.7H31v13z" />
              </svg>
              <blockquote className={`mt-6 leading-relaxed ${i === 0 ? "text-xl font-medium" : "text-[17px]"}`}>{r.body}</blockquote>
              <figcaption className={`mt-8 text-sm font-medium ${i === 0 ? "text-white/60" : "text-muted"}`}>{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ───────── 공지 + FAQ ───────── */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <div className="flex items-end justify-between">
              <h2 className="text-[1.75rem] font-bold tracking-tight">공지사항</h2>
              <Link href="/notices" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue hover:text-ink">
                전체 보기 <ArrowIcon />
              </Link>
            </div>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {notices.map((n) => (
                <li key={n.id}>
                  <Link href={`/notices/${n.id}`} className="group flex items-center gap-4 py-5">
                    <span
                      className={`w-12 shrink-0 rounded-md py-1 text-center text-xs font-semibold ${
                        n.pinned ? "bg-blue text-white" : "bg-surface text-muted"
                      }`}
                    >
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
          </div>
          <div>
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
          </div>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
