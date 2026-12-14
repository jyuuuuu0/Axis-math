import type { Metadata } from "next";
import Image from "next/image";
import ConsultForm from "@/components/ConsultForm";
import { brand, photos } from "@/lib/data";

export const metadata: Metadata = { title: "상담 신청" };

const after = [
  { title: "연락", body: "영업일 기준 하루 안에 담당 강사가 전화드립니다." },
  { title: "진단 평가", body: "토요일 오전 11시, 50분 동안 현재 실력을 확인합니다." },
  { title: "결과 상담", body: "평가 결과를 함께 보고 들어갈 반을 정합니다." },
];

export default function ConsultPage() {
  return (
    <section className="grid-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:px-8 md:py-20">
        <aside>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">상담 신청</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            남겨 주신 내용을 보고 학년에 맞는 강사가 직접 연락드립니다.
          </p>

          <div className="relative mt-9 hidden aspect-[4/3] overflow-hidden rounded-[24px] md:block">
            <Image src={photos.pencil.src} alt={photos.pencil.alt} fill sizes="40vw" className="object-cover" />
          </div>

          <h2 className="mt-10 text-lg font-bold">신청 후 이렇게 진행돼요</h2>
          <ol className="mt-4 space-y-4">
            {after.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="tnum grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1 leading-relaxed">
                  <strong className="font-semibold">{a.title}</strong>
                  <span className="text-muted"> — {a.body}</span>
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 border-t border-line pt-6 text-[15px] text-muted">
            바로 통화를 원하시면{" "}
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="tnum font-semibold text-ink underline underline-offset-4">
              {brand.phone}
            </a>
            <br />
            {brand.hours}
          </p>
        </aside>

        <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgb(14_27_54/0.35)] md:p-10">
          <ConsultForm />
        </div>
      </div>
    </section>
  );
}
