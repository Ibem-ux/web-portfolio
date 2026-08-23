export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <main
        id="main-content"
        className="flex flex-1 items-center justify-center px-6 py-16"
      >
        <section aria-labelledby="hero-title" className="max-w-2xl text-center">
          <p className="font-display text-xs tracking-[0.35em] uppercase text-candle-600 sm:text-sm">
            The scriptorium opens soon
          </p>
          <h1 className="mt-5 font-display text-4xl leading-tight font-bold text-ink-900 sm:text-5xl md:text-6xl">
            A Chronicle in the Making
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-700 sm:text-xl">
            An immersive medieval-fantasy portfolio is being forged — parchment,
            candlelight, and code. Return when the torches are lit.
          </p>
        </section>
      </main>

      <footer className="border-t border-parchment-300 px-6 py-6 text-center">
        <p className="text-sm text-ink-500">Built by torchlight.</p>
      </footer>
    </div>
  );
}
