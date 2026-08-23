import { bio } from "../../data/portfolio";
import { DustMotes } from "../ambient/DustMotes";
import { Reveal } from "../Reveal";
import { linkButtonClass } from "../linkButton";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative scroll-mt-24 overflow-hidden px-6 py-24 sm:py-32"
    >
      <div aria-hidden="true" className="candle-halo flicker" />
      <DustMotes />
      <Reveal className="relative mx-auto max-w-2xl text-center">
        <p className="font-display text-xs tracking-[0.35em] text-candle-600 uppercase sm:text-sm">
          Full-stack developer
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-ink-900 sm:text-5xl md:text-6xl">
          Ibem
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-700 sm:text-xl">
          {bio}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className={linkButtonClass("primary")}>
            View projects
          </a>
          <a href="#contact" className={linkButtonClass("secondary")}>
            Send word
          </a>
        </div>
        <p aria-hidden="true" className="mt-10 text-2xl text-candle-500">
          ❦
        </p>
      </Reveal>
    </section>
  );
}
