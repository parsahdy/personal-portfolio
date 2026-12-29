import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Oswald } from "next/font/google";
import { siteConfig } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — AI Engineer & Data Scientist`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.summary[0],
  keywords: [
    "Parsa Heydari",
    "AI Engineer",
    "Data Scientist",
    "Machine Learning Engineer",
    "LLM Engineer",
    "RAG",
    "AI Agents",
    "FastAPI",
    "Python",
    "Tehran",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — AI Engineer & Data Scientist`,
    description: siteConfig.summary[0],
    firstName: "Parsa",
    lastName: "Heydari",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Parsa Heydari — AI Engineer and Data Scientist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI Engineer & Data Scientist`,
    description: siteConfig.summary[0],
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0b0d",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  ...(siteConfig.profileImage
    ? { image: new URL(siteConfig.profileImage, siteConfig.url).toString() }
    : {}),
  description: siteConfig.summary[0],
  jobTitle: "AI Engineer / Data Scientist",
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tehran",
    addressCountry: "IR",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Kharazmi University",
      address: { "@type": "PostalAddress", addressLocality: "Karaj", addressCountry: "IR" },
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Islamic Azad University, Science and Research Branch",
      address: { "@type": "PostalAddress", addressLocality: "Tehran", addressCountry: "IR" },
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "AI Agents",
    "Machine Learning",
    "Data Science",
    "Backend Engineering",
    "FastAPI",
  ],
  knowsLanguage: ["Persian", "English"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
