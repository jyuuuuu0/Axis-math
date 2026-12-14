import Image from "next/image";
import type { Teacher } from "@/lib/data";

export function TeacherPhoto({ teacher, sizes, priority }: { teacher: Teacher; sizes: string; priority?: boolean }) {
  return (
    <div className="group/photo relative aspect-[4/5] overflow-hidden rounded-[24px] bg-surface">
      <Image
        src={teacher.photo.src}
        alt={teacher.photo.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top transition-transform duration-700 group-hover/photo:scale-[1.04]"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
      <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
        {teacher.grades}
      </span>
    </div>
  );
}

export default function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article>
      <TeacherPhoto teacher={teacher} sizes="(min-width: 1024px) 25vw, 50vw" />
      <p className="mt-5 text-sm font-semibold text-blue">{teacher.role}</p>
      <h3 className="mt-1 text-2xl font-bold tracking-tight">{teacher.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">“{teacher.quote}”</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {teacher.subjects.map((s) => (
          <li key={s} className="rounded-full bg-surface px-2.5 py-1 text-[13px] font-medium text-muted">
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
