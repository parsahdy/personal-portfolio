import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const contactDetails = [
  {
    label: "Location",
    value: siteConfig.location,
    href: null,
  },
  {
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
  },
  {
    label: "GitHub",
    value: "@parsahdy",
    href: siteConfig.github,
  },
  {
    label: "LinkedIn",
    value: "/in/parsahdy",
    href: siteConfig.linkedin,
  },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Contact"
            titleId="contact-title"
            title={
              <>
                Let&apos;s work{" "}
                <br />
                <span className="text-accent">together.</span>
              </>
            }
            description="Interested in AI engineering, LLM-powered applications, intelligent automation, and scalable software systems? Feel free to get in touch."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-14">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group block border-y border-line py-8"
            >
              <span className="label text-muted">Email</span>
              <span className="mt-4 flex items-center justify-between gap-4">
                <span className="break-all text-[clamp(1.3rem,4vw,3.4rem)] font-medium leading-none tracking-[-0.03em] text-bone transition-colors group-hover:text-accent">
                  {siteConfig.email}
                </span>
                <ArrowUpRight
                  className="size-7 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </span>
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${siteConfig.email}`} className="btn btn-accent">
                Send an email
                <Mail className="size-4" aria-hidden="true" />
              </a>
              <CopyEmailButton />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((detail) => (
            <div key={detail.label} className="bg-ink p-5">
              <p className="label-sm text-muted">{detail.label}</p>
              {detail.href ? (
                <a
                  href={detail.href}
                  target={detail.href.startsWith("http") ? "_blank" : undefined}
                  rel={detail.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-bone transition-colors hover:text-accent"
                >
                  {detail.label === "Phone" ? (
                    <Phone className="size-3.5 text-accent" aria-hidden="true" />
                  ) : null}
                  {detail.value}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-bone">
                  <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                  {detail.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
