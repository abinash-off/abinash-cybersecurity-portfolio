import type { Metadata } from "next";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolio.name} | Cybersecurity & Digital Forensics`,
  description: "Cybersecurity and Digital Forensics student portfolio showcasing security projects, technical study areas, and learning.",
  keywords: [portfolio.name, "cybersecurity student", "digital forensics", "SOC analyst", "security portfolio"],
  authors: [{ name: portfolio.name, url: portfolio.linkedin }],
  creator: portfolio.name,
  other: {
    email: portfolio.email,
    linkedin: portfolio.linkedin,
    github: portfolio.github,
  },
  openGraph: { title: `${portfolio.name} | Cybersecurity & Digital Forensics`, description: "Cybersecurity and Digital Forensics student portfolio showcasing security projects, technical study areas, and learning.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.name,
    email: `mailto:${portfolio.email}`,
    sameAs: [portfolio.linkedin, portfolio.github],
  };

  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />{children}</body></html>;
}
