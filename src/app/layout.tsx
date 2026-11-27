import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anshpatoliya.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ansh Patoliya | AI Engineer & Software Builder",
    template: "%s | Ansh Patoliya",
  },
  description:
    "AI Engineer and Software Builder specializing in production Generative AI, computer vision systems, and full-stack software applications. B.Tech in CSE (AI & ML) at Adani University.",
  keywords: [
    "Ansh Patoliya",
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "Computer Vision",
    "Full Stack Developer",
    "LangGraph",
    "StockMind AI",
    "Vision Control",
    "ResolveX",
    "Adani University",
  ],
  authors: [{ name: "Ansh Patoliya", url: siteUrl }],
  creator: "Ansh Patoliya",
  publisher: "Ansh Patoliya",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ansh Patoliya | AI Engineer & Software Builder",
    description:
      "Architecting production Generative AI agents, computer vision pipelines, and full-stack software systems deployed to active users.",
    url: siteUrl,
    siteName: "Ansh Patoliya Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ansh Patoliya | AI Engineer & Software Builder",
    description:
      "Architecting production Generative AI agents, computer vision pipelines, and full-stack software systems deployed to active users.",
    creator: "@anshpatoliya27",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ansh Patoliya",
  url: siteUrl,
  image: `${siteUrl}/images/profile.jpg`,
  jobTitle: "AI Engineer & Software Builder",
  worksFor: {
    "@type": "Organization",
    name: "Adani University",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Adani University",
    location: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "India",
    },
  },
  sameAs: [
    "https://github.com/anshpatoliya27",
    "https://www.linkedin.com/in/ansh-patoliya-755345359/",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Computer Vision",
    "Full-Stack Development",
    "Python",
    "PyTorch",
    "TensorFlow",
    "Next.js",
    "FastAPI",
    "PostgreSQL",
    "LangGraph",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#0A0A0F] text-[#F4F4F8] antialiased">
        {/* Accessible Skip to Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#7C5CFF] focus:text-white focus:rounded-xl focus:font-mono focus:text-sm focus:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
