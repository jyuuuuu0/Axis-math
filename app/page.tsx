import Image from "next/image";
import Link from "next/link";
import { brand, photos, sampleReviews, strengths } from "@/lib/data";
import { formatDate, getNotices } from "@/lib/notices";
import ConsultCta from "@/components/ConsultCta";

const flow = [
  { title: "개념 설명", body: "강사가 판서로 개념을 설명하고, 학생은 자기 말로 다시 정리합니다." },
  { title: "유형 풀이", body: "난도를 단계별로 올리며 같은 개념을 여러 유형으로 풉니다." },
  { title: "노트 확인", body: "수업 끝 10분, 강사가 한 명씩 풀이 노트를 보고 코멘트합니다." },
  { title: "토요 클리닉", body: "그 주에 틀린 문제를 다시 풀고, 틀린 이유를 말로 설명합니다." },
];

export const revalidate = 60;

export default async function Home() {
  const notices = (await getNotices()).slice(0, 3);

  return (
    <>
      {/* 히어로 */}
      <section className="grid-paper border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.05fr_1fr] md:gap-14 md:px-8 md:py-20">
          <div>
            <p className="text-[15px] font-semibold text-navy-soft">중등부 · 고등부 수학 소수반</p>
            <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.15] tracking-[-0.03em] md:text-[3.6rem]">
              풀이에는
              <br />
              기준선이 있습니다.
            </h1>
            <div className="animate-axis axis-rule mt-7 max-w-md" aria-hidden="true" />
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
              한 반 8명. 개념을 설명하는 첫 줄부터 실전 답안의 마지막 줄까지, 강사가 직접 확인합니다.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/consult"
                className="rounded-full bg-navy px-7 py-3.5 font-semibold text-white transition-colors hover:bg-ink"
              >
                상담 신청하기
              </Link>
              <Link
                href="/classes"
                className="rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:border-navy"
              >
                수업 안내 보기
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-[5/6]">
              <Image
                src={photos.hero.src}
                alt={photos.hero.alt}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <Link
              href="/notices/winter-intensive-2027"
              className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_18px_40px_-20px_rgb(14_27_54/0.45)] transition-transform hover:-translate-y-0.5 md:-left-8 md:right-auto md:w-80"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-pencil-soft text-sm font-bold text-ink tnum">
                12.29
              </span>
              <span>
                <span className="block text-[15px] font-semibold">겨울방학 특강 모집 중</span>
                <span className="block text-sm text-muted">8주 과정 · 반별 정원 8명</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 강점 */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-24 md:px-8 md:pt-28">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <h2 className="text-3xl font-bold leading-snug tracking-tight md:text-4xl">
            {brand.short}이
            <br />
            다르게 하는 세 가지
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {strengths.map((s) => (
              <li key={s.title} className="grid grid-cols-[6.5rem_1fr] gap-6 py-7 md:grid-cols-[9rem_1fr]">
                <p className="tnum text-4xl font-extrabold tracking-tight text-navy md:text-5xl">
                  {s.stat}
                  <span className="ml-0.5 text-lg font-bold md:text-xl">{s.unit}</span>
                </p>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 수업 흐름 */}
      <section className="bg-fog">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image
              src={photos.writing.src}
              alt={photos.writing.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">한 번의 수업은 이렇게 흘러갑니다</h2>
            <ol className="mt-9 space-y-0">
              {flow.map((f, i) => (
                <li key={f.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-7 last:pb-0">
                  {i < flow.length - 1 && (
                    <span className="absolute left-[1.2rem] top-10 bottom-1 w-px bg-line" aria-hidden="true" />
                  )}
                  <span className="grid size-10 place-items-center rounded-full border border-navy bg-white text-sm font-bold text-navy tnum">
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-bold">{f.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 예시 후기 */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">수강 후기</h2>
          <p className="rounded-full bg-pencil-soft px-3.5 py-1.5 text-sm font-medium text-ink">
            아래는 포트폴리오용 예시 후기입니다
          </p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {sampleReviews.map((r) => (
            <li key={r.who} className="flex flex-col justify-between rounded-2xl border border-line p-7">
              <p className="text-[17px] leading-relaxed">“{r.body}”</p>
              <p className="mt-6 text-sm text-muted">{r.who}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 최근 공지 */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight">공지사항</h2>
            <Link href="/notices" className="text-[15px] font-semibold text-navy-soft hover:text-ink">
              전체 보기
            </Link>
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {notices.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/notices/${n.id}`}
                  className="group flex flex-col gap-1 py-5 md:flex-row md:items-center md:gap-6"
                >
                  <span className="w-14 shrink-0 text-sm font-semibold text-navy-soft">{n.category}</span>
                  <span className="flex-1 font-medium group-hover:underline group-hover:underline-offset-4">
                    {n.title}
                  </span>
                  <time className="tnum text-sm text-muted" dateTime={n.published_at}>
                    {formatDate(n.published_at)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ConsultCta />
    </>
  );
}
