import { ArrowUpRight } from "lucide-react";
import { featuredProjects, gridProjects } from "@/data/projects";
import { siteConfig } from "@/config/site";
import { FeaturedProject } from "@/components/ui/FeaturedProject";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Open Source"
            titleId="projects-title"
            title={
              <>
                Selected{" "}
                <br />
                <span className="text-outline">work.</span>
              </>
            }
            description="Nine selected projects I've built and worked on — from RAG infrastructure to fine-tuning."
          />
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-10">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 100}>
              <FeaturedProject project={project} index={index + 1} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex items-end justify-between gap-4 border-t border-line pt-6">
          <p className="label text-muted">More projects</p>
          <p className="label-sm text-muted">03 — 09</p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {gridProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 60} className="h-full">
              <ProjectCard project={project} index={index + 3} />
            </Reveal>
          ))}

          <Reveal delay={60} className="h-full">
            <a
              href={siteConfig.githubRepositories}
              target="_blank"
              rel="noreferrer noopener"
              className="card group flex h-full min-h-[17rem] flex-col justify-between overflow-hidden p-6 transition-colors duration-300 hover:border-accent hover:bg-accent"
              aria-label="View all projects on GitHub"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label-sm text-muted transition-colors group-hover:text-ink/70">
                  More on GitHub
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[0.95] text-bone transition-colors group-hover:text-ink">
                  View all projects
                  <br />
                  on GitHub
                </p>
                <p className="label-sm mt-4 text-muted transition-colors group-hover:text-ink/70">
                  Repositories, experiments, and works in progress
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
