import type { EducationItem, Language } from "@/types";

export const education: readonly EducationItem[] = [
  {
    degree: "Master of Science",
    field: "Computer Engineering",
    institution: "Kharazmi University",
    location: "Karaj, Iran",
    period: "September 2024 — Present",
    status: "In progress",
  },
  {
    degree: "Bachelor of Science",
    field: "Mechanical Engineering",
    institution: "Islamic Azad University, Science and Research Branch",
    location: "Tehran, Iran",
    period: "September 2018 — August 2023",
    status: "Graduated",
  },
];

export const languages: readonly Language[] = [
  { name: "Persian", level: "Native" },
  { name: "English", level: "Upper Intermediate" },
];
