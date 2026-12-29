import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#home" className="display text-3xl leading-none sm:text-4xl">
              Parsa Heydari<span className="text-accent">.</span>
            </a>
            <p className="label mt-3 text-muted">AI Engineer / Data Scientist</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              Building LLM systems, retrieval pipelines, and the backend software that keeps them
              reliable.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="label-sm text-muted">Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-bone/80 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="label-sm text-muted">Connect</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label-sm inline-flex items-center gap-2 text-bone/80 transition-colors hover:text-accent"
                >
                  <GitHubIcon className="size-3.5" />
                  GitHub
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label-sm inline-flex items-center gap-2 text-bone/80 transition-colors hover:text-accent"
                >
                  <LinkedInIcon className="size-3.5" />
                  LinkedIn
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="label-sm inline-flex items-center gap-2 text-bone/80 transition-colors hover:text-accent"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Email
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="label-sm mt-5 text-muted">{siteConfig.location}</p>
          </div>
        </div>

        <div className="label-sm mt-12 flex flex-col gap-4 border-t border-line pt-6 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Parsa Heydari. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Next.js / TypeScript</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
