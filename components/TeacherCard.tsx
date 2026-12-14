import type { Teacher } from "@/lib/data";
import { AxisSymbol } from "./Logo";

/** 실존 인물 사진 대신 이름 첫 글자로 만든 프로필 (가상 강사) */
export function TeacherMonogram({ teacher, index }: { teacher: Teacher; index: number }) {
  const tones = [
    "from-[#13306b] to-[#0a1a3f]",
    "from-[#2f5bea] to-[#13306b]",
    "from-[#1f4597] to-[#0a1a3f]",
    "from-[#3b6df0] to-[#1a3a85]",
  ];
  return (
    <div className={`relative isolate flex aspect-[4/5] overflow-hidden rounded-[24px] bg-gradient-to-br ${tones[index % tones.length]}`}>
      <AxisSymbol tone="light" className="absolute -right-8 -top-6 -z-10 size-48 opacity-[0.12]" />
      <span className="m-auto text-[7.5rem] font-extrabold leading-none tracking-tight text-white/95">{teacher.name[0]}</span>
      <span className="absolute bottom-5 left-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
        {teacher.grades}
      </span>
    </div>
  );
}

export default function TeacherCard({ teacher, index }: { teacher: Teacher; index: number }) {
  return (
    <article>
      <TeacherMonogram teacher={teacher} index={index} />
      <p className="mt-5 text-sm font-semibold text-blue">{teacher.role}</p>
      <h3 className="mt-1 text-2xl font-bold tracking-tight">{teacher.name}</h3>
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
