import { principles } from "@/data/how-i-work";
import { Asterisk } from "@/components/ui/Asterisk";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowIWork() {
  return (
    <section id="how-i-work" aria-labelledby="how-i-work-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="How I Work"
            titleId="how-i-work-title"
            title={
              <>
                Engineering,{" "}
                <br />
                <span className="text-outline">not guesswork.</span>
              </>
            }
            description="The way I approach engineering problems."
          />
        </Reveal>

        <div className="mt-14 grid gap-x-16 border-t border-line lg:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal
              key={principle.title}
              delay={index * 70}
              className="group relative border-b border-line py-8 lg:even:border-l lg:even:border-line lg:even:pl-12 lg:py-10"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="label text-accent">0{index + 1}</span>
                <span className="label-sm text-muted">Principle</span>
              </div>
              <h3 className="display-md mt-8 text-[1.6rem] lg:text-[2rem]">
                {principle.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                {principle.description}
              </p>
              <div
                className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-line"
                aria-hidden="true"
              >
                <div className="h-px w-0 bg-accent transition-all duration-500 group-hover:w-16" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="label-sm flex flex-wrap items-center gap-3 text-muted">
            <Asterisk className="size-4 text-accent" />
            The interesting part is usually the failure mode.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
