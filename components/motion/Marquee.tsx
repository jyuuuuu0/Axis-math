import { BookOpen, Calculator, Compass, PencilRuler, Pi, Sigma, SquareFunction, Ruler } from "lucide-react";

const items = [
  { icon: BookOpen, label: "중등 수학" },
  { icon: SquareFunction, label: "공통수학1" },
  { icon: Calculator, label: "공통수학2" },
  { icon: Sigma, label: "수학Ⅰ" },
  { icon: Pi, label: "수학Ⅱ" },
  { icon: PencilRuler, label: "미적분" },
  { icon: Compass, label: "기하" },
  { icon: Ruler, label: "확률과 통계" },
];

/** 다루는 과목이 가로로 천천히 흐르는 띠 */
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-5" aria-label="다루는 과목">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <ul className="marquee flex w-max gap-3">
        {row.map(({ icon: Icon, label }, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap"
          >
            <Icon className="size-[18px] text-blue" strokeWidth={2} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
