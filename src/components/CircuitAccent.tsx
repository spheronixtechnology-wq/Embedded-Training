export function CircuitCornerAccent({
  className = "",
  opacity = 0.22,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 260 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      {/* Crisp subtle PCB routing traces and solder vias */}
      <path d="M0 32H74L98 56H186L210 32H260" stroke="#147BFF" strokeWidth="1.2" />
      <path d="M0 56H52L76 80H154L178 104H260" stroke="#147BFF" strokeWidth="1" />
      <path d="M40 0V18L64 42" stroke="#147BFF" strokeWidth="1" />
      <path d="M128 0V36L146 54" stroke="#147BFF" strokeWidth="1" />
      <path d="M210 140V116L190 96" stroke="#147BFF" strokeWidth="1" />
      {/* Vias */}
      <circle cx="98" cy="56" r="3" fill="#020D17" stroke="#147BFF" strokeWidth="1.4" />
      <circle cx="186" cy="56" r="3" fill="#020D17" stroke="#147BFF" strokeWidth="1.4" />
      <circle cx="154" cy="80" r="2.6" fill="#020D17" stroke="#147BFF" strokeWidth="1.3" />
      <circle cx="178" cy="104" r="3" fill="#020D17" stroke="#147BFF" strokeWidth="1.4" />
      <circle cx="64" cy="42" r="2.5" fill="#147BFF" />
      <circle cx="146" cy="54" r="2.5" fill="#147BFF" />
    </svg>
  );
}

export function HardwareSectionDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-[1px] w-full overflow-hidden ${
        dark ? "bg-white/10" : "bg-[#DFE6EF]"
      }`}
    >
      <div className="absolute left-1/2 top-0 flex -translate-x-1/2 items-center gap-1.5">
        <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#005BFF]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#005BFF]" />
        <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#005BFF]" />
      </div>
    </div>
  );
}

