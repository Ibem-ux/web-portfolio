export function linkButtonClass(variant: "primary" | "secondary"): string {
  const base =
    "inline-flex min-h-11 items-center justify-center rounded-sm border px-5 font-display text-xs uppercase tracking-widest transition-colors";
  return variant === "primary"
    ? `${base} border-oak-900 bg-oak-900 text-parchment-50 hover:bg-oak-800`
    : `${base} border-oak-700/70 text-oak-800 hover:border-candle-600 hover:text-candle-600`;
}
