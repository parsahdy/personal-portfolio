import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { ProjectPlate } from "@/components/ui/ProjectPlate";

type FeaturedProjectProps = {
  project: Project;
  index: number;
};

export function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const number = String(index).padStart(2, "0");
  const isLightPlate = project.plate === "supportmind";

  return (
    <article className="group flex flex-col">
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer noopener"
        className="plate relative block aspect-[16/10] overflow-hidden transition-colors duration-300 group-hover:border-accent/60"
        aria-label={`Open the ${project.title} repository on GitHub`}
      >
        {project.plate ? <ProjectPlate plate={project.plate} /> : null}
        <span
          className={`absolute right-4 top-4 label-sm ${
            isLightPlate ? "text-ink/50" : "text-muted"
          }`}
        >
          Plate / {number}
        </span>
      </a>

      <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
        <div>
          <p className="label-sm flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
            <span className="text-accent">/{number}</span>
            <span>{project.category}</span>
          </p>
          <h3 className="display-md mt-3 text-[clamp(1.8rem,3vw,2.75rem)]">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors duration-200 group-hover:text-accent"
            >
              {project.title}
            </a>
          </h3>
        </div>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${project.title} on GitHub`}
          className="mt-1 shrink-0 text-muted transition-colors hover:text-accent"
        >
          <ArrowUpRight className="size-6" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
        {project.technologies.map((technology) => (
          <li key={technology} className="chip">
            {technology}
          </li>
        ))}
      </ul>

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer noopener"
        className="label mt-6 inline-flex w-fit items-center gap-2 text-bone transition-colors hover:text-accent"
      >
        View repository
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </article>
  );
}
