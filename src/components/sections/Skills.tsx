import { skillGroups } from "../../data/portfolio";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-24 border-t border-parchment-300 bg-parchment-50 px-6 py-20"
    >
      <Reveal>
        <SectionHeading
          id="skills-title"
          kicker="Guild training"
          title="Skills"
          intro="The crafts practiced at the workbench, grouped by trade."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-md border border-parchment-300 bg-parchment-100 p-6"
            >
              <h3 className="font-display text-sm uppercase tracking-widest text-ink-900">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-stone-400/50 bg-parchment-50 px-3 py-1 text-sm text-ink-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
