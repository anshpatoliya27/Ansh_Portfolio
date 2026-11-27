import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

// Dynamic imports for below-the-fold sections to split client JS bundles and maximize performance
const Projects = dynamic(() => import("@/components/Projects"));
const Experience = dynamic(() => import("@/components/Experience"));
const Skills = dynamic(() => import("@/components/Skills"));
const Ventures = dynamic(() => import("@/components/Ventures"));
const Education = dynamic(() => import("@/components/Education"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <>
      {/* Top Navbar Header */}
      <Navbar />

      {/* Main Landmark with Skip Link target */}
      <main
        id="main-content"
        tabIndex={-1}
        className="w-full relative bg-[#0A0A0F] text-[#F4F4F8] min-h-screen selection:bg-[#7C5CFF]/30 selection:text-white focus:outline-none"
      >
        {/* 1. Hero (Above the fold, statically loaded for instant LCP) */}
        <Hero />

        {/* Below-the-fold sections (Dynamically loaded chunks) */}
        <div className="w-full">
          {/* 2 & 3. Featured Projects + More Projects */}
          <Projects />

          {/* 4. Experience */}
          <Experience />

          {/* 5. Skills */}
          <Skills />

          {/* 6. Ventures & Live Products */}
          <Ventures />

          {/* 7. Education + Hackathon */}
          <Education />

          {/* 8. Contact & Footer */}
          <Contact />
        </div>
      </main>
    </>
  );
}
