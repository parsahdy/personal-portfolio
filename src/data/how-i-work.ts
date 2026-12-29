import type { Principle } from "@/types";

export const principles: readonly Principle[] = [
  {
    title: "Engineering Before Abstraction",
    description:
      "I start with requirements, constraints, and failure scenarios. The architecture should follow the problem, not the framework.",
  },
  {
    title: "Reliability and Scalability",
    description:
      "Fault tolerance, asynchronous processing, idempotency, and concurrency are design inputs. Systems should degrade predictably and grow without a rewrite.",
  },
  {
    title: "Practical AI Engineering",
    description:
      "I build LLM systems end to end: retrieval, agents, fine-tuning, evaluation, and the backend work that makes them usable.",
  },
  {
    title: "Continuous Learning",
    description:
      "I learn by building. Each project is a way to test an idea, understand a trade-off, and raise the standard of the next system.",
  },
];
