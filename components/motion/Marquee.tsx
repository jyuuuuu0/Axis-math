const items = ["중등 수학", "공통수학1", "공통수학2", "수학Ⅰ", "수학Ⅱ", "미적분", "확률과 통계", "기하"];

/** 다루는 과목이 가로로 천천히 흐르는 띠 */
export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-b border-line bg-white py-7" aria-label="다루는 과목">
      <ul className="marquee flex w-max items-center">
        {row.map((label, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex items-center text-[1.6rem] font-bold tracking-tight text-ink/85 whitespace-nowrap md:text-[2rem]">
            <span className="px-8">{label}</span>
            <span className="size-1.5 rounded-full bg-blue" />
          </li>
        ))}
      </ul>
    </div>
  );
}
