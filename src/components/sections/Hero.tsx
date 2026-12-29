import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Asterisk } from "@/components/ui/Asterisk";
import { Portrait, PortraitContactLinks } from "@/components/ui/Portrait";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      <div className="shell">
        <div className="flex items-start justify-between gap-6 border-b border-line pb-6">
          <div className="space-y-2">
            <p className="label flex items-center gap-2 text-muted">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              AI Engineer
            </p>
            <p className="label text-muted">Data / LLM / Systems</p>
          </div>
          <div className="hidden text-right sm:block">
            <p className="label text-muted">{siteConfig.location}</p>
            <p className="label mt-2 text-muted">{siteConfig.timezone}</p>
          </div>
        </div>

        <div className="mt-8 flex items-end justify-between gap-6">
          <p className="label text-muted">
            <span className="block">
              Hi there <span aria-hidden="true">👋</span>
            </span>
            <span className="mt-2 block text-bone">My name is</span>
          </p>
          <Asterisk className="hidden size-9 text-accent sm:block" />
        </div>

        <h1 id="hero-title" aria-label="Parsa Heydari" className="display-xl mt-6">
          <span className="block">Parsa</span>
          <span className="block text-accent">Heydari</span>
        </h1>

        <div className="mt-8 grid gap-10 border-t border-line pt-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <div>
            <p className="label text-accent">AI Engineer / Data Scientist</p>
            <div className="mt-5 max-w-2xl space-y-4 text-[0.95rem] leading-relaxed text-muted sm:text-base">
              {siteConfig.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-accent">
                View projects
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get in touch
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <Portrait />
            <div>
              <p className="label-sm flex items-center gap-2 text-muted">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                {siteConfig.location}
              </p>
              <div className="mt-3">
                <PortraitContactLinks />
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#about"
            className="label group flex w-fit items-center gap-3 text-muted transition-colors hover:text-bone"
          >
            Scroll to explore
            <ArrowDown
              className="size-4 text-accent transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <div className="label-sm flex flex-wrap gap-x-5 gap-y-2 text-muted">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="transition-colors hover:text-accent"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>

      <p className="label-sm absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-muted 2xl:block">
        Portfolio — Vol. 01
      </p>
    </section>
  );
}
