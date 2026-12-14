import Image from "next/image";

export default function PageHeader({
  title,
  description,
  photo,
}: {
  title: string;
  description: string;
  photo: { src: string; alt: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{description}</p>
      </div>
    </section>
  );
}
