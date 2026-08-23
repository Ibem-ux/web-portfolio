import { MotionConfig } from "framer-motion";
import { PreferencesProvider, usePreferences } from "./context/PreferencesContext";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

const PLACEHOLDER_SECTIONS = [
  {
    id: "about",
    title: "About",
    blurb: "The tale of the developer behind the code.",
  },
  {
    id: "skills",
    title: "Skills",
    blurb: "The tools and crafts carried in the satchel.",
  },
  {
    id: "projects",
    title: "Projects",
    blurb: "Quests completed and chronicles written.",
  },
  {
    id: "contact",
    title: "Contact",
    blurb: "Send word by raven.",
  },
] as const;

function AppShell() {
  const { motion } = usePreferences();

  return (
    <MotionConfig reducedMotion={motion === "reduced" ? "always" : "never"}>
      <div className="flex min-h-dvh flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <SiteHeader />

        <main id="main-content" className="flex-1">
          <section
            id="home"
            className="scroll-mt-24 px-6 py-24 text-center sm:py-32"
          >
            <div className="mx-auto max-w-2xl">
              <p className="font-display text-xs tracking-[0.35em] text-candle-600 uppercase sm:text-sm">
                The scriptorium opens soon
              </p>
              <h1 className="mt-5 font-display text-4xl leading-tight font-bold text-ink-900 sm:text-5xl md:text-6xl">
                A Chronicle in the Making
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-700 sm:text-xl">
                An immersive medieval-fantasy portfolio is being forged —
                parchment, candlelight, and code. Return when the torches are
                lit.
              </p>
              <p aria-hidden="true" className="mt-8 text-2xl text-candle-500">
                ❦
              </p>
            </div>
          </section>

          {PLACEHOLDER_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-24 border-t border-parchment-300 px-6 py-20"
            >
              <div className="mx-auto max-w-2xl text-center">
                <h2
                  id={`${section.id}-title`}
                  className="font-display text-3xl font-bold text-ink-900 sm:text-4xl"
                >
                  {section.title}
                </h2>
                <p className="mt-4 text-lg text-ink-700">{section.blurb}</p>
                <p className="mt-2 text-sm text-ink-500 italic">
                  This chamber is still being furnished.
                </p>
              </div>
            </section>
          ))}
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <AppShell />
    </PreferencesProvider>
  );
}
