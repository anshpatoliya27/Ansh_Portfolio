import CyberScene from "@/components/canvas/CyberScene";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Terminal from "@/components/Terminal";
import Skills from "@/components/Skills";
import Events from "@/components/Events";
import Certifications from "@/components/Certifications";
import GitHubStats from "@/components/GitHubStats";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full relative bg-[#030308] selection:bg-[#00f0ff]/20 selection:text-white min-h-screen">
      {/* Hardware-Accelerated Smooth Cursor */}
      <CustomCursor />

      {/* High-Performance 3D WebGL Background Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <CyberScene />
      </div>

      {/* Floating Header HUD */}
      <Navbar />

      {/* Main Interactive Foreground Content */}
      <div className="relative z-10 w-full">
        <Hero />
        <About />
        <Projects />
        <Terminal />
        <Skills />
        <Events />
        <Certifications />
        <GitHubStats />
        <Resume />
        <Contact />
      </div>
    </main>
  );
}
