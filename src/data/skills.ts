import type { SkillGroup } from "@/types";

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Programming Languages",
    items: ["Python", "C/C++"],
  },
  {
    title: "Data Analysis & Visualization",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Microsoft Excel", "Power BI"],
  },
  {
    title: "Machine Learning & Deep Learning",
    items: ["Scikit-learn", "PyTorch", "TensorFlow", "Keras"],
  },
  {
    title: "LLM & Retrieval Systems",
    items: ["NLP", "RAG", "FAISS", "LlamaIndex", "Haystack", "LangChain", "LangGraph"],
  },
  {
    title: "LLM Fine-Tuning & Optimization",
    items: ["Unsloth", "LoRA", "QLoRA", "Model Quantization"],
  },
  {
    title: "AI Agents & Automation",
    items: ["AI Agents", "AutoGen", "CrewAI"],
  },
  {
    title: "RAG & Agent Evaluation",
    items: [
      "RAGAS",
      "DeepEval",
      "TruLens",
      "LangSmith",
      "LLM-as-a-Judge",
      "Recall@k",
      "MRR",
      "nDCG",
      "Faithfulness",
      "Answer Relevancy",
    ],
  },
  {
    title: "Local LLMs & Inference",
    items: ["Ollama", "llama.cpp", "vLLM", "GGUF Quantization", "Local Model Deployment"],
  },
  {
    title: "Backend & API Development",
    items: ["Flask", "Django", "FastAPI", "RESTful APIs"],
  },
  {
    title: "Distributed Systems & Software Engineering",
    items: [
      "Message Queues",
      "Background Workers",
      "Celery",
      "RabbitMQ",
      "Idempotency",
      "Rate Limiting",
      "Reconciliation",
      "Reliability",
      "Scalability",
    ],
  },
  {
    title: "Concurrency & Data Consistency",
    items: [
      "Async Programming",
      "Multithreading",
      "Multiprocessing",
      "Race Condition Handling",
      "Atomic Database Operations",
      "Compare-and-Set (CAS)",
    ],
  },
  {
    title: "Databases",
    items: ["Advanced SQL", "MySQL", "SQL Server", "T-SQL"],
  },
  {
    title: "MLOps & Deployment",
    items: ["MLflow", "Docker", "GitHub Actions", "Linux"],
  },
];
