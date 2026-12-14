import type { Metadata } from "next";
import Image from "next/image";
import ConsultForm from "@/components/ConsultForm";
import { brand, enrollSteps, photos } from "@/lib/data";

export const metadata: Metadata = { title: "상담 신청" };

export default function ConsultPage() {
  return (
    <section className="container-x py-10 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <aside className="flex flex-col">
          <p className="text-sm font-medium text-muted">
            홈 <span className="mx-1.5 text-subtle" aria-hidden="true">/</span> 상담 신청
          </p>
          <h1 className="rise rise-1 mt-4 text-[2.5rem] font-bold leading-tight tracking-[-0.03em] md:text-[3.25rem]">상담 신청</h1>
          <p className="rise rise-2 mt-4 max-w-md text-lg leading-relaxed text-muted">
            남겨 주신 내용을 보고 학년에 맞는 담당 강사가 직접 연락드립니다. 진단 평가와 상담은 무료입니다.
          </p>

          <div className="relative mt-10 hidden aspect-[16/11] overflow-hidden rounded-[28px] lg:block">
            <Image src={photos.calm.src} alt={photos.calm.alt} fill sizes="40vw" className="object-cover" />
          </div>

          <ol className="mt-10 space-y-5">
            {enrollSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="tnum grid size-9 shrink-0 place-items-center rounded-xl bg-sky text-sm font-bold text-blue">{i + 1}</span>
                <div className="pt-1">
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-0.5 text-[15px] text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-[22px] bg-surface p-6">
            <p className="text-sm text-muted">바로 통화를 원하시면</p>
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum mt-1 block text-2xl font-bold">
              {brand.phone}
            </a>
            <p className="mt-1 text-sm text-muted">
              {brand.hours} · {brand.closed}
            </p>
          </div>
        </aside>

        <div className="h-fit rounded-[32px] border border-line bg-white p-6 shadow-lift md:p-10 lg:sticky lg:top-28">
          <h2 className="text-xl font-bold">신청서 작성</h2>
          <p className="mt-1 text-[15px] text-muted">모든 항목은 필수예요. 1분이면 끝나요.</p>
          <div className="mt-8">
            <ConsultForm />
          </div>
        </div>
      </div>
    </section>
  );
}
