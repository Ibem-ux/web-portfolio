import type { Project } from "../data/portfolio";
import { linkButtonClass } from "./linkButton";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-md border border-parchment-300 bg-parchment-50 p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-bold text-ink-900">
          {project.title}
        </h3>
        {project.teamProject ? (
          <span className="shrink-0 rounded-full border border-brass-600/60 bg-brass-400/15 px-2.5 py-1 font-display text-[0.65rem] uppercase tracking-widest text-brass-600">
            Team project
          </span>
        ) : null}
      </div>

      <p className="mt-1 text-sm font-medium text-candle-600">{project.subtitle}</p>
      <p className="mt-3 flex-1 leading-relaxed text-ink-700">
        {project.description}
      </p>

      <ul aria-label={`Technologies used in ${project.title}`} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-stone-400/50 px-2.5 py-1 text-xs text-ink-700"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-parchment-200 pt-4">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkButtonClass(link.variant)}
            aria-label={`${link.label} — ${project.title} (opens in a new tab)`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
