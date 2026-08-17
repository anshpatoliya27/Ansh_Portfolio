import CyberScene from "@/components/canvas/CyberScene";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import Trajectory from "@/components/Trajectory";
import Projects from "@/components/Projects";
import Entrepreneurship from "@/components/Entrepreneurship";
import Hackathons from "@/components/Hackathons";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import LiveDeployments from "@/components/LiveDeployments";
import Terminal from "@/components/Terminal";
import Education from "@/components/Education";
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

      {/* Floating Header Navigation */}
      <Navbar />

      {/* Structured Portfolio Narrative */}
      <div className="relative z-10 w-full">
        <Hero />
        <About />
        <Philosophy />
        <Trajectory />
        <Projects />
        <Entrepreneurship />
        <Hackathons />
        <Experience />
        <Skills />
        <LiveDeployments />
        <Terminal />
        <Education />
        <GitHubStats />
        <Resume />
        <Contact />
      </div>
    </main>
  );
}
