export function SectionHead({
  title,
  description,
  align = "left",
  tone = "dark",
  action,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: React.ReactNode;
}) {
  return (
    <div
      className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <h2 className={`text-[1.9rem] font-bold leading-[1.25] tracking-[-0.025em] md:text-[2.5rem] ${tone === "light" ? "text-white" : ""}`}>
          {title}
        </h2>
        {description && (
          <p className={`mt-4 text-[17px] leading-relaxed ${tone === "light" ? "text-white/70" : "text-muted"}`}>{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
