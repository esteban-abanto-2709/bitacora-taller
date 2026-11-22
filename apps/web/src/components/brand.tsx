export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" aria-hidden="true" className={className}>
      <rect width="128" height="128" rx="28" fill="#F59E0B" />
      <g transform="translate(64 68) scale(1.3)">
        <path
          d="M -24 24 A 34 34 0 1 1 24 24"
          fill="none"
          stroke="#1C1917"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <g transform="rotate(-45) scale(0.85)">
          <rect
            x="-28"
            y="-4.5"
            width="44"
            height="9"
            rx="4.5"
            fill="#1C1917"
          />
          <circle cx="22" cy="0" r="11" fill="#1C1917" />
          <rect x="23" y="-4" width="12" height="8" fill="#F59E0B" />
          <circle cx="-28" cy="0" r="7" fill="#1C1917" />
          <circle cx="-28" cy="0" r="3" fill="#F59E0B" />
        </g>
      </g>
    </svg>
  );
}

export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Logo className="size-8" />
      <span className="text-xl font-semibold text-foreground">Bitácora</span>
    </div>
  );
}
