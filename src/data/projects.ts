import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    slug: "docforge",
    title: "DocForge",
    category: "Distributed Systems / RAG Infrastructure",
    description:
      "A multi-tenant document ingestion platform built around the failure cases: control and data planes are separated, uploads stream directly to object storage, and files are processed asynchronously by Celery workers. Idempotency, retries, dead-letter queues, tenant fairness, backpressure, and reconciliation are part of the design.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "RabbitMQ",
      "Celery",
      "Redis",
      "SeaweedFS",
      "Qdrant",
    ],
    github: "https://github.com/parsahdy/DocForge",
    featured: true,
    plate: "docforge",
  },
  {
    slug: "supportmind",
    title: "SupportMind",
    category: "LLM Fine-Tuning / Evaluation",
    description:
      "An end-to-end fine-tuning lab for a structured customer-support assistant. It covers synthetic dataset engineering, chat-template-aware tokenization, 4-bit quantization, QLoRA adapters, supervised fine-tuning with TRL, evaluation, structured JSON validation, and adapter export.",
    technologies: ["Python", "Qwen3", "Unsloth", "QLoRA", "LoRA", "PyTorch", "TRL"],
    github: "https://github.com/parsahdy/SupportMind-Unsloth-Lab",
    featured: true,
    plate: "supportmind",
  },
  {
    slug: "local-llm-inference",
    title: "Local LLM Inference",
    category: "Inference / Quantization",
    description:
      "A local inference project built around llama.cpp and quantized GGUF models, exploring efficient execution on resource-constrained hardware. Includes a containerized environment, benchmarking components, and automated tests.",
    technologies: ["Python", "llama.cpp", "GGUF", "Docker"],
    github: "https://github.com/parsahdy/Local-LLM-Inference",
  },
  {
    slug: "agentic-ai-customer-support",
    title: "Agentic AI Customer Support",
    category: "AI Agents / RAG",
    description:
      "An agentic support platform that routes requests through direct, retrieval, and tool-based paths with LangGraph. Combines FAISS retrieval, business tools, conversation memory, response evaluation, and human-in-the-loop escalation for sensitive cases.",
    technologies: ["Python", "LangGraph", "LangChain", "FastAPI", "FAISS", "RAG"],
    github: "https://github.com/parsahdy/Agentic-AI-Customer-Support",
  },
  {
    slug: "loglens",
    title: "LogLens",
    category: "Developer Tooling / Observability",
    description:
      "A lightweight Python log analyzer for operational insight. It parses and classifies entries by severity, analyzes HTTP status codes and error rates, identifies problematic endpoints, and generates structured JSON and Markdown reports.",
    technologies: ["Python", "CLI", "Pytest", "JSON", "Markdown"],
    github: "https://github.com/parsahdy/LogLens_",
  },
  {
    slug: "ai-customer-support-automation",
    title: "AI Support Automation",
    category: "RAG / Workflow Automation",
    description:
      "An AI-powered support automation platform that classifies incoming requests, routes them through workflows, retrieves knowledge with RAG, and generates grounded responses. Complex cases can be escalated to a human operator.",
    technologies: ["Python", "FastAPI", "RAG", "LLMs", "Automation"],
    github: "https://github.com/parsahdy/AI-Customer-Support-Automation-Platform",
  },
  {
    slug: "personal-finance-assistant",
    title: "Personal Finance Assistant",
    category: "Django / Applied ML",
    description:
      "A Django application that combines a machine-learning model with an LLM and RAG pipeline to analyze monthly and annual income and expense reports, producing predictive insights and financial recommendations.",
    technologies: ["Python", "Django", "Machine Learning", "LLM", "RAG"],
    github: "https://github.com/parsahdy/Personal-Finance-Assistant",
  },
  {
    slug: "twitter-sentiment-analysis",
    title: "Twitter Sentiment Analysis",
    category: "Data Science / NLP",
    description:
      "A sentiment-classification study on the Sentiment140 dataset, exploring traditional machine-learning baselines and deeper modelling approaches alongside exploratory data analysis and visualization.",
    technologies: ["Python", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/parsahdy/-Twitter-Sentiment-Analysis",
  },
  {
    slug: "text-to-sql",
    title: "TextToSQL",
    category: "LLM / SQL",
    description:
      "A lightweight application that translates natural-language questions into SQL queries using a large language model.",
    technologies: ["Python", "LLM", "SQL"],
    github: "https://github.com/parsahdy/TextToSQL",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const gridProjects = projects.filter((project) => !project.featured);
