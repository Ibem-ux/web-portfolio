interface SectionHeadingProps {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
}

export function SectionHeading({ id, kicker, title, intro }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-display text-xs tracking-[0.35em] text-candle-600 uppercase">
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lg text-ink-700">{intro}</p> : null}
    </div>
  );
}
