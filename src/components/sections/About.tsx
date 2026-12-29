import { Asterisk } from "@/components/ui/Asterisk";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const facts = [
  {
    label: "Focus",
    value: "LLM systems, RAG, AI agents, backend reliability",
  },
  {
    label: "Currently",
    value: "MSc Computer Engineering, Kharazmi University",
  },
  {
    label: "Based in",
    value: "Tehran, Iran",
  },
  {
    label: "Languages",
    value: "Persian (native) · English (upper intermediate)",
  },
] as const;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="A Little Context"
            titleId="about-title"
            title={
              <>
                Thoughtful systems.{" "}
                <br />
                <span className="text-outline">Practical AI.</span>
              </>
            }
            description="I care about the space between a model that works in a notebook and a system that works in production."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="display-md max-w-md text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.06]">
              Build for the <span className="text-outline">failure case.</span>{" "}
              <br />
              Then the <span className="text-accent">happy path.</span>
            </p>
            <p className="label-sm mt-6 text-muted">A working principle</p>
            <Asterisk className="mt-12 hidden size-10 text-accent lg:block" />
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-5 text-[0.95rem] leading-relaxed text-muted sm:text-base">
              <p>
                I&apos;m an AI engineer and data scientist based in Tehran, working across applied
                machine learning, LLM systems, and backend engineering. My projects usually start
                with a practical question: how does this behave when the data is messy, the queue
                is backed up, or the model is wrong?
              </p>
              <p>
                That has led me to document ingestion pipelines, retrieval and agent workflows,
                fine-tuning experiments, and the APIs and data models that hold them together. I
                like work where the model is only one part of the system.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-ink p-5">
                  <dt className="label-sm text-muted">{fact.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-bone/85">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
