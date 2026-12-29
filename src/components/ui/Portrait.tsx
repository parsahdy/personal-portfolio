import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

function PortraitPlaceholder() {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-surface"
      role="img"
      aria-label="Portrait placeholder for Parsa Heydari"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(242,239,233,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,239,233,0.08) 1px, transparent 1px)",
          backgroundSize: "2.25rem 2.25rem",
        }}
      />
      <div aria-hidden="true" className="absolute inset-4 border border-line" />
      <span className="absolute left-5 top-5 label-sm text-muted">AI / DS</span>
      <span className="absolute right-5 top-5 size-1.5 rounded-full bg-accent" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="display absolute bottom-5 left-5 text-[clamp(3.5rem,6vw,5.5rem)] leading-[0.75] text-bone"
      >
        PH
        <span className="text-accent">.</span>
      </span>
      <span className="absolute bottom-6 right-5 label-sm text-muted">TEHRAN / IR</span>
      <span aria-hidden="true" className="absolute left-5 top-1/2 h-px w-8 bg-accent/70" />
    </div>
  );
}

export function Portrait() {
  return (
    <figure className="w-full max-w-[15.5rem]">
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
        {siteConfig.profileImage ? (
          <Image
            src={siteConfig.profileImage}
            alt="Parsa Heydari"
            fill
            sizes="(max-width: 1024px) 220px, 264px"
            className="object-cover"
            priority
          />
        ) : (
          <PortraitPlaceholder />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 size-3 border-l border-t border-accent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 size-3 border-b border-r border-accent"
        />
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-4 label-sm text-muted">
        <span>Portrait / 2026</span>
        <span className="flex items-center gap-2">
          <MapPin className="size-3" aria-hidden="true" />
          Tehran
        </span>
      </figcaption>
    </figure>
  );
}

export function PortraitContactLinks() {
  return (
    <ul className="space-y-2.5">
      <li>
        <a
          href={`mailto:${siteConfig.email}`}
          className="label-sm flex items-start gap-2 text-muted transition-colors hover:text-accent"
        >
          <Mail className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span className="break-all">{siteConfig.email}</span>
        </a>
      </li>
      <li>
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noreferrer noopener"
          className="label-sm flex items-center gap-2 text-muted transition-colors hover:text-accent"
        >
          <GitHubIcon className="size-3.5 shrink-0" />
          github.com/parsahdy
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </li>
      <li>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          className="label-sm flex items-center gap-2 text-muted transition-colors hover:text-accent"
        >
          <LinkedInIcon className="size-3.5 shrink-0" />
          LinkedIn
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
