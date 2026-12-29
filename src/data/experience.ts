import type { ExperienceItem } from "@/types";

export const experience: readonly ExperienceItem[] = [
  {
    company: "Megachat Company",
    role: "AI Engineer Intern",
    period: "April 2025 — September 2025",
    location: "Tehran, Iran",
    summary:
      "Worked on a locally hosted academic advising agent, from model serving to grounded retrieval.",
    bullets: [
      "Built an academic advising AI agent to help students with course and study guidance, powered by a locally hosted Llama 3.1 model served via Ollama.",
      "Designed and implemented a Retrieval-Augmented Generation (RAG) pipeline using LangChain to ground the agent's responses in relevant educational content.",
    ],
    technologies: ["Python", "Llama 3.1", "Ollama", "LangChain", "RAG"],
  },
  {
    company: "Goldis Company",
    role: "Backend Developer Intern",
    period: "April 2024 — August 2024",
    location: "Tehran, Iran",
    summary:
      "Built backend services and REST APIs for a small-scale social networking platform.",
    bullets: [
      "Developed backend services for a small-scale social networking platform using Flask and MySQL.",
      "Designed and implemented RESTful APIs to support core application features.",
      "Improved system efficiency by over 30% through code optimization and database query refactoring.",
    ],
    technologies: ["Python", "Flask", "MySQL", "REST APIs"],
  },
];
