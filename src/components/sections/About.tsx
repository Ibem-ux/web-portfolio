import { bio } from "../../data/portfolio";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 border-t border-parchment-300 bg-parchment-50 px-6 py-20"
    >
      <Reveal>
        <SectionHeading id="about-title" kicker="The tale" title="About" />
        <div className="mx-auto mt-8 max-w-2xl space-y-4 text-lg leading-relaxed text-ink-700">
          <p>{bio}</p>
          <p>
            The toolkit spans Flutter and Dart for Android, React and Next.js
            for the web, Node and Express with Prisma and PostgreSQL behind the
            scenes — with JWT-based auth done properly and Docker keeping
            deployments boring, in the best possible way.
          </p>
          <p>
            I work comfortably solo or in a team; BITS, a biometric timekeeping
            system built alongside other contributors, taught me plenty about
            shared codebases, honest commit history, and systems that have to
            keep working in the real world.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
