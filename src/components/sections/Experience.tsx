import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Experience"
            titleId="experience-title"
            title={
              <>
                Built through{" "}
                <br />
                <span className="text-outline">experience.</span>
              </>
            }
            description="Where I've gained hands-on experience."
          />
        </Reveal>

        <div className="mt-14 border-t border-line">
          {experience.map((job, index) => (
            <Reveal key={job.company} className="border-b border-line">
              <article className="grid gap-6 py-10 lg:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-10">
                <span className="label text-accent">0{index + 1}</span>

                <div>
                  <p className="label-sm text-muted">{job.period}</p>
                  <h3 className="display-md mt-4 text-[1.8rem]">{job.company}</h3>
                  <p className="mt-2 text-sm text-bone">{job.role}</p>
                  <p className="label-sm mt-3 text-muted">{job.location}</p>
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-muted">{job.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-bone/80"
                      >
                        <span
                          className="mt-[0.65rem] h-px w-4 shrink-0 bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <ul
                    className="mt-6 flex flex-wrap gap-1.5"
                    aria-label={`${job.company} technologies`}
                  >
                    {job.technologies.map((technology) => (
                      <li key={technology} className="chip">
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
