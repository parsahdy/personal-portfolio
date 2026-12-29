"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Plus, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const menu = document.getElementById("mobile-menu");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menu) return;

      const focusable = Array.from(
        menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-line bg-ink/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell grid h-20 grid-cols-[auto_1fr_auto] items-center gap-4 lg:h-[5.5rem]">
          <a
            href="#home"
            className="display text-[1.65rem] leading-none tracking-[-0.04em] text-bone transition-colors hover:text-accent"
            aria-label="Parsa Heydari — back to top"
            onClick={() => setActive("")}
          >
            PH<span className="text-accent">.</span>
          </a>

          <p className="label-sm hidden justify-self-center text-muted xl:block">
            AI Engineer / Data Scientist
          </p>

          <nav aria-label="Primary" className="hidden items-center gap-5 justify-self-end lg:flex xl:gap-7">
            {navigation.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`label-sm relative py-2 transition-colors duration-200 ${
                    isActive ? "text-bone" : "text-muted hover:text-bone"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="label-sm flex items-center gap-2 justify-self-end py-2 text-bone transition-colors hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
          >
            Menu
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-enter fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink lg:hidden"
        >
          <div className="shell flex h-20 shrink-0 items-center justify-between border-b border-line">
            <a
              href="#home"
              className="display text-[1.65rem] leading-none tracking-[-0.04em]"
              aria-label="Parsa Heydari — back to top"
              onClick={() => setOpen(false)}
            >
              PH<span className="text-accent">.</span>
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="label-sm flex items-center gap-2 text-bone transition-colors hover:text-accent"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
            >
              Close
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="shell mt-6">
            {navigation.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between gap-4 border-b border-line py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="label-sm text-accent">0{index + 1}</span>
                  <span className="display text-[2rem] leading-none">{item.label}</span>
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="shell mt-8 grid gap-6 pb-12">
            <a href={`mailto:${siteConfig.email}`} className="btn btn-accent w-full">
              Email me
              <Mail className="size-4" aria-hidden="true" />
            </a>

            <div className="flex items-start gap-3 text-muted">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="label-sm text-bone">Based in</p>
                <p className="mt-1 text-sm">{siteConfig.location}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer noopener"
                className="label-sm flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <GitHubIcon className="size-4" />
                GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="label-sm flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
