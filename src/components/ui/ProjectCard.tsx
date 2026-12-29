import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index).padStart(2, "0");

  return (
    <article className="card group flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <span className="label text-accent">/{number}</span>
        <span className="label-sm max-w-[60%] text-right text-muted">{project.category}</span>
      </div>

      <h3 className="display-md mt-8 text-[1.65rem] sm:text-[1.85rem]">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer noopener"
          className="transition-colors duration-200 group-hover:text-accent"
        >
          {project.title}
        </a>
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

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
        className="label mt-auto flex w-fit items-center gap-2 pt-7 text-muted transition-colors group-hover:text-bone"
        aria-label={`Open the ${project.title} repository on GitHub`}
      >
        GitHub
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </article>
  );
}
