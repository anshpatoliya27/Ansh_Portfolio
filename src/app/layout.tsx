import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ansh Patoliya | AI Engineer, Software Builder & Product Entrepreneur",
  description:
    "Personal portfolio of Ansh Patoliya — AI Engineer, Software Builder, and Entrepreneur. Specializing in Machine Learning, Computer Vision, Generative AI, Agentic Systems, and full-stack software applications. I don't just learn AI. I build with it.",
  keywords: [
    "Ansh Patoliya",
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "Agentic AI",
    "Full Stack Developer",
    "Computer Vision",
    "Adani University",
    "ResolveX",
    "SitePeak",
  ],
  authors: [{ name: "Ansh Patoliya" }],
  openGraph: {
    title: "Ansh Patoliya | AI Engineer & Software Builder",
    description: "I don't just learn AI. I build with it. Explore deployed systems, hackathons, and AI products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans bg-[#030308] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
