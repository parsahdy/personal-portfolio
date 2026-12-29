import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Technical Skills"
            titleId="skills-title"
            title={
              <>
                The stack{" "}
                <br />
                <span className="text-outline">behind the work.</span>
              </>
            }
            description="Technologies and tools I work with, grouped by the problems they solve."
          />
        </Reveal>

        <div className="mt-14 grid gap-x-16 lg:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={(index % 4) * 50}
              className="border-t border-line py-6"
            >
              <div className="flex gap-5">
                <span className="label-sm mt-0.5 shrink-0 text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="label text-bone">{group.title}</h3>
                  <ul
                    className="mt-3 flex flex-wrap gap-1.5"
                    aria-label={`${group.title} skills`}
                  >
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
