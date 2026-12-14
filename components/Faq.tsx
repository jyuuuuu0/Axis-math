import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span className="flex gap-3">
              <span className="text-blue" aria-hidden="true">Q</span>
              {f.q}
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
              <svg viewBox="0 0 16 16" className="size-3.5"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
          </summary>
          <p className="pb-6 pl-7 pr-12 text-[16px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
