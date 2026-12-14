import Image from "next/image";
import Link from "next/link";
import { brand, enrollSteps, photos } from "@/lib/data";

export default function ConsultCta() {
  return (
    <section className="container-x pb-20 md:pb-28">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-7 py-14 text-white md:rounded-[40px] md:px-14 md:py-20">
        <Image src={photos.library.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-ink/90 to-navy/70" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <div>
            <h2 className="text-[2rem] font-bold leading-[1.25] tracking-[-0.025em] md:text-[2.75rem]">
              첫 상담은
              <br />
              진단 평가로 시작합니다
            </h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/70">
              50분 평가 후 담당 강사와 결과를 함께 보고, 지금 들어갈 반을 정합니다. 평가 비용은 없습니다.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/consult" className="rounded-full bg-white px-7 py-4 font-semibold text-ink transition-colors hover:bg-sky">
                상담 신청하기
              </Link>
              <a
                href={`tel:${brand.phone.replace(/-/g, "")}`}
                className="tnum rounded-full border border-white/25 px-7 py-4 font-semibold text-white transition-colors hover:border-white/60"
              >
                전화 {brand.phone}
              </a>
            </div>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {enrollSteps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm">
                <span className="tnum text-sm font-semibold text-[#8fb0ff]">STEP {i + 1}</span>
                <p className="mt-2 text-lg font-bold">{s.title}</p>
                <p className="mt-1 text-[15px] text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
