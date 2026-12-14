import Image from "next/image";
import type { Photo } from "@/lib/data";

export default function PageHeader({
  title,
  description,
  photo,
  crumb,
}: {
  title: string;
  description: string;
  photo: Photo;
  crumb: string;
}) {
  return (
    <section className="container-x pt-6 md:pt-8">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-ink md:rounded-[36px]">
        <Image src={photo.src} alt="" fill priority sizes="(min-width: 1216px) 1152px, 100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(10_26_63/0.94)_0%,rgb(10_26_63/0.82)_45%,rgb(10_26_63/0.35)_100%)]" />
        <div className="px-7 pb-12 pt-14 text-white md:px-14 md:pb-16 md:pt-20">
          <p className="text-sm font-medium text-white/60">
            홈 <span className="mx-1.5 text-white/35" aria-hidden="true">/</span> {crumb}
          </p>
          <h1 className="rise rise-1 mt-4 text-[2.25rem] font-bold leading-tight tracking-[-0.025em] md:text-[3.25rem]">{title}</h1>
          <p className="rise rise-2 mt-4 max-w-xl text-[17px] leading-relaxed text-white/75 md:text-lg">{description}</p>
        </div>
      </div>
    </section>
  );
}
