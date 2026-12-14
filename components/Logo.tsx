export function Logo({ tone = "brand", className = "" }: { tone?: "brand" | "white"; className?: string }) {
  const color = tone === "white" ? "text-white" : "text-primary";

  return (
    <span className={`inline-flex items-center gap-2 ${color} ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden>
        <ellipse cx="16" cy="13.5" rx="3.1" ry="8" />
        <ellipse cx="16" cy="15" rx="3" ry="7" transform="rotate(-26 16 18)" />
        <ellipse cx="16" cy="15" rx="3" ry="7" transform="rotate(26 16 18)" />
        <ellipse cx="16" cy="17" rx="2.5" ry="5.6" transform="rotate(-50 16 20)" />
        <ellipse cx="16" cy="17" rx="2.5" ry="5.6" transform="rotate(50 16 20)" />
        <path d="M9.5 24.2c2.1 1.8 4.2 2.6 6.5 2.6s4.4-.8 6.5-2.6c-2.1.9-4.2 1.4-6.5 1.4s-4.4-.5-6.5-1.4z" />
      </svg>
      <span className="font-display text-[18px] leading-none font-semibold tracking-wide sm:text-[22px]">Тодмонгол</span>
    </span>
  );
}
