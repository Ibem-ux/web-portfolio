import { MotionConfig } from "framer-motion";
import { PreferencesProvider, usePreferences } from "./context/PreferencesContext";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { Contact } from "./components/sections/Contact";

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
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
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
