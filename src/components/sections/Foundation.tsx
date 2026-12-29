import { education, languages } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Foundation() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="The Foundation"
            titleId="education-title"
            title={
              <>
                Always{" "}
                <br />
                <span className="text-outline">learning.</span>
              </>
            }
            description="Education, languages, and the base I keep building on."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            {education.map((item) => (
              <Reveal key={item.degree} className="border-t border-line py-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="label-sm text-muted">{item.period}</span>
                  <span className="label-sm text-accent">{item.status}</span>
                </div>
                <h3 className="display-md mt-4 text-[1.7rem]">{item.field}</h3>
                <p className="mt-1 text-sm text-bone">{item.degree}</p>
                <p className="mt-2 text-sm text-muted">
                  {item.institution} · {item.location}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="border border-line p-6">
              <p className="label text-muted">Languages</p>
              <ul className="mt-6 divide-y divide-line">
                {languages.map((language) => (
                  <li
                    key={language.name}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm text-bone">{language.name}</span>
                    <span className="label-sm text-muted">{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-line p-6">
              <p className="label text-muted">Currently</p>
              <p className="mt-3 text-sm leading-relaxed text-bone/80">
                MSc Computer Engineering at Kharazmi University, with a focus on applied AI systems
                and reliable backend engineering.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
