const TAGLINE = "유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요";

const PRIMARY = {
  href: "https://nadoo-traffic-car.vercel.app",
  label: "🚦 자동차 유튜브 신호등",
};

const CHIPS = [
  { href: "https://nadoo-traffic-realestate.vercel.app", label: "부동산" },
  { href: "https://nadoo-traffic-coin.vercel.app", label: "코인" },
];

const linkRel = { target: "_blank", rel: "noopener noreferrer" } as const;

function Chips({ className }: { className?: string }) {
  return (
    <span className={className}>
      {CHIPS.map((chip) => (
        <a
          key={chip.href}
          href={chip.href}
          {...linkRel}
          className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted hover:border-gold/60 hover:text-gold"
        >
          {chip.label}
        </a>
      ))}
    </span>
  );
}

/** Small cross-promo for the car YouTube traffic-light site. */
export function TrafficLightPromo({ variant = "line" }: { variant?: "line" | "card" }) {
  if (variant === "card") {
    return (
      <aside
        className="max-w-xl rounded-xl border border-line bg-card px-4 py-3 sm:px-5"
        aria-label="나두 유튜브 신호등"
      >
        <a
          href={PRIMARY.href}
          {...linkRel}
          className="text-sm text-paper underline decoration-line underline-offset-4 hover:text-gold"
        >
          {PRIMARY.label}
        </a>
        <p className="mt-1 text-xs leading-5 text-muted">{TAGLINE}</p>
        <Chips className="mt-2 flex flex-wrap gap-1.5" />
      </aside>
    );
  }

  return (
    <div className="mt-4 border-t border-line/70 pt-4" role="group" aria-label="나두 유튜브 신호등">
      <p className="text-[11px] leading-5 text-muted">{TAGLINE}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <a
          href={PRIMARY.href}
          {...linkRel}
          className="text-paper underline decoration-line underline-offset-4 hover:text-gold"
        >
          {PRIMARY.label}
        </a>
        <Chips className="inline-flex flex-wrap gap-1.5" />
      </p>
    </div>
  );
}
