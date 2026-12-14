import Link from "next/link";
import { brand } from "@/lib/data";

export default function ConsultCta() {
  return (
    <section className="grid-paper-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">첫 상담은 진단 평가로 시작합니다</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-white/70">
            50분 평가 후 담당 강사와 결과를 함께 보고, 지금 들어갈 반을 정합니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/consult"
            className="rounded-full bg-pencil px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-white"
          >
            상담 신청하기
          </Link>
          <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum text-white/80 hover:text-white">
            {brand.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
