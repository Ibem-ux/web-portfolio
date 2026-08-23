import { projects } from "../../data/portfolio";
import { ProjectCard } from "../ProjectCard";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 border-t border-parchment-300 px-6 py-20"
    >
      <Reveal>
        <SectionHeading
          id="projects-title"
          kicker="Quest log"
          title="Projects"
          intro="Three chronicles from the workshop — each one designed, built, and shipped."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Reveal key={project.id} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
