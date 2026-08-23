export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brass-600/50 bg-oak-900 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 text-center sm:flex-row sm:justify-between">
        <p className="font-display text-xs tracking-widest text-parchment-300 uppercase">
          © {year} Ibem
        </p>
        <p className="text-sm text-stone-400 italic">Built by torchlight.</p>
      </div>
    </footer>
  );
}
