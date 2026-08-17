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
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="w-full relative bg-black text-white min-h-screen">
      {/* Top Navbar */}
      <Navbar />

      {/* Structured Sections */}
      <div className="w-full">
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
        <Contact />
      </div>
    </main>
  );
}
