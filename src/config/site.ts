/**
 * Central site configuration.
 *
 * TODO before deploying: set `url` to the real production domain.
 * TODO: replace `profileImage` with "/profile.jpg" after adding the photo
 * to the `public` folder. While it is `null`, a typographic placeholder is shown.
 */
export const siteConfig = {
  name: "Parsa Heydari",
  shortName: "Parsa",
  role: "AI Engineer / Data Scientist",
  roleLong: "AI Engineer / Data Scientist / Builder",
  location: "Tehran, Iran",
  timezone: "UTC+3:30",
  email: "parsaheydari42@gmail.com",
  phone: "+98 938 225 3735",
  phoneHref: "tel:+989382253735",
  url: "https://parsaheydari.dev",
  github: "https://github.com/parsahdy",
  githubRepositories: "https://github.com/parsahdy?tab=repositories",
  // Normalised from the LinkedIn badge in the GitHub profile README.
  linkedin: "https://www.linkedin.com/in/parsahdy",
  profileImage: null as string | null,
  summary: [
    "AI Engineer and Data Scientist/Analyst with hands-on experience building FastAPI web applications, deploying LLM-powered RAG systems, developing AI agents, and performing data-driven analysis using Python, Excel, and Power BI.",
    "Skilled at integrating machine learning models and data-driven insights into production-ready solutions that improve system performance and deliver real business value to users.",
  ],
  shortBio:
    "I build AI systems that hold up outside the notebook — retrieval pipelines, agents, fine-tuned models, and the backend engineering around them.",
} as const;
