import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiCheckCircle,
  FiAlertCircle,
  FiLayers,
  FiCpu,
  FiTrendingUp,
  FiPlay,
} from "react-icons/fi";
import {
  projects,
  getProjectBySlug,
  getNextProject,
  ProjectStatus,
} from "@/data/projects";
import Card from "@/components/ui/Card";
import ImageFrame from "@/components/ui/ImageFrame";
import TechBadge from "@/components/ui/TechBadge";
import MetricPill from "@/components/ui/MetricPill";
import Button from "@/components/ui/Button";
import ArchitectureDiagram from "@/components/ui/ArchitectureDiagram";
import VideoDemo from "@/components/ui/VideoDemo";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzE0MTMyNCIvPjwvc3ZnPg==";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
    };
  }

  return {
    title: `${project.title} · Technical Case Study`,
    description: project.oneLiner,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · Technical Case Study | Ansh Patoliya`,
      description: project.oneLiner,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · Technical Case Study | Ansh Patoliya`,
      description: project.oneLiner,
      creator: "@anshpatoliya27",
    },
  };
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const getBadgeStyle = () => {
    switch (status) {
      case "Shipped":
        return {
          container: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
          dot: "bg-emerald-400",
        };
      case "Live":
        return {
          container: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
          dot: "bg-cyan-400",
        };
      case "Prototype":
        return {
          container: "bg-[#7C5CFF]/15 text-[#C4B5FD] border-[#7C5CFF]/30",
          dot: "bg-[#7C5CFF]",
        };
      case "Concept":
        return {
          container: "bg-amber-500/15 text-amber-300 border-amber-500/30",
          dot: "bg-amber-400",
        };
    }
  };

  const style = getBadgeStyle();

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium border ${style.container}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot} animate-pulse`} />
      {status}
    </span>
  );
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F4F4F8] selection:bg-[#7C5CFF]/30 selection:text-white pb-24">
      {/* Top Sticky Navigation Bar */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0A0A0F]/85 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-mono text-[#A6A6BC] hover:text-white transition-colors group"
          >
            <FiArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-mono text-[#8E8EA8]">
              {project.category.join(" · ")}
            </span>
            <StatusBadge status={project.status} />
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main id="main-content" tabIndex={-1} className="max-w-6xl mx-auto px-6 pt-12 sm:pt-16 space-y-16 sm:space-y-20 focus:outline-none">
        {/* A. HERO SECTION */}
        <header className="space-y-8">
          <div className="space-y-4 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono text-[#7C5CFF] tracking-wider uppercase">
                {`${project.year} // ${project.role}`}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-space-grotesk tracking-tight text-white">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-[#C8C8DC] font-light leading-relaxed">
              {project.oneLiner}
            </p>
          </div>

          {/* Metrics & Tech Badges */}
          <div className="flex flex-wrap items-center justify-between gap-6 p-6 rounded-2xl bg-[#121120] border border-white/[0.08]">
            {/* Metric Pills */}
            <div className="flex flex-wrap gap-2.5">
              {project.metrics.map((m, idx) => (
                <MetricPill
                  key={m.label}
                  variant={idx === 0 ? "primary" : idx === 1 ? "cyan" : "neutral"}
                >
                  <span className="font-semibold text-white">
                    <AnimatedCounter value={m.value} />
                  </span>
                  <span className="text-[#8E8EA8]"> {m.label}</span>
                </MetricPill>
              ))}
            </div>

            {/* Links & Source Code Actions */}
            <div className="flex flex-wrap items-center gap-3">
              {project.links.github && (
                <Button
                  variant="secondary"
                  size="sm"
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<FiGithub size={14} />}
                >
                  Source Code
                </Button>
              )}

              {project.links.live && (
                <Button
                  variant="primary"
                  size="sm"
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  icon={<FiExternalLink size={14} />}
                >
                  Live Deployment
                </Button>
              )}
            </div>
          </div>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-mono text-[#8E8EA8] mr-2">Technologies:</span>
            {project.techStack.map((tech) => (
              <TechBadge key={tech} variant="primary">
                {tech}
              </TechBadge>
            ))}
          </div>

          {/* Large 16:10 Cover Image */}
          <div className="w-full pt-4">
            <ImageFrame
              title={`${project.title.toLowerCase()} // system overview`}
              url={project.links.live || undefined}
              aspect="16:10"
              className="w-full shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              <Image
                src={project.cover}
                alt={`${project.title} Cover Preview`}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover object-top"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </ImageFrame>
          </div>
        </header>

        {/* B & C. THE PROBLEM & THE SOLUTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card
            hoverGlow={true}
            accent="indigo"
            className="p-8 sm:p-10 space-y-4 border border-white/[0.08] bg-[#0E0D1A]"
          >
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#7C5CFF] uppercase tracking-wider">
              <FiAlertCircle size={16} />
              <span>The Problem</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white">
              Engineering Challenge
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4E5] font-light leading-relaxed">
              {project.problem}
            </p>
          </Card>

          <Card
            hoverGlow={true}
            accent="cyan"
            className="p-8 sm:p-10 space-y-4 border border-white/[0.08] bg-[#0E0D1A]"
          >
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#22D3EE] uppercase tracking-wider">
              <FiCheckCircle size={16} />
              <span>The Solution</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white">
              System Architecture & Implementation
            </h2>
            <p className="text-sm sm:text-base text-[#D4D4E5] font-light leading-relaxed">
              {project.solution}
            </p>
          </Card>
        </section>

        {/* D. VISUAL ARCHITECTURE WORKFLOW DIAGRAM */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 text-[#A78BFA] text-xs font-mono uppercase tracking-widest">
              <FiLayers size={14} />
              <span>System Data Flow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
              Technical Architecture & Pipeline
            </h2>
          </div>

          <ArchitectureDiagram steps={project.architecture} />
        </section>

        {/* INTERACTIVE VIDEO DEMONSTRATION */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 text-[#A78BFA] text-xs font-mono uppercase tracking-widest">
              <FiPlay size={14} />
              <span>Interactive Demo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
              System Walkthrough & Visual Proof
            </h2>
          </div>

          <VideoDemo
            videoSrc={project.demoVideo}
            posterSrc={project.cover}
            title={`${project.title} Interface Walkthrough`}
            aspect="16:10"
          />
        </section>

        {/* E. GALLERY (RENDER ONLY IF IMAGES EXIST) */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/20 text-[#22D3EE] text-xs font-mono uppercase tracking-widest">
                <FiCpu size={14} />
                <span>Interface & Artifacts</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
                Application Gallery & Verification
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {project.gallery.map((imgUrl, gIdx) => (
                <div
                  key={gIdx}
                  className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/[0.1] bg-[#121120] group shadow-xl"
                >
                  <Image
                    src={imgUrl}
                    alt={`${project.title} Artifact ${gIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* F. CHALLENGES AND RESULTS (2-COLUMN CARDS) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Challenges */}
          <Card
            hoverGlow={true}
            accent="none"
            className="p-8 space-y-6 border border-white/[0.08] bg-[#0E0D1A]"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
              <FiAlertCircle size={15} />
              <span>Technical Hurdles</span>
            </div>
            <h3 className="text-xl font-bold font-space-grotesk text-white">
              Challenges Overcome
            </h3>
            <ul className="space-y-4">
              {project.challenges.map((c, cIdx) => (
                <li key={cIdx} className="flex items-start gap-3 text-sm text-[#C8C8DC] font-light leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Results */}
          <Card
            hoverGlow={true}
            accent="none"
            className="p-8 space-y-6 border border-white/[0.08] bg-[#0E0D1A]"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
              <FiTrendingUp size={15} />
              <span>Verified Results</span>
            </div>
            <h3 className="text-xl font-bold font-space-grotesk text-white">
              Measured Outcomes
            </h3>
            <ul className="space-y-4">
              {project.results.map((r, rIdx) => (
                <li key={rIdx} className="flex items-start gap-3 text-sm text-[#C8C8DC] font-light leading-relaxed">
                  <FiCheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* G. LEARNINGS (HIGHLIGHTED CALLOUT) */}
        <section>
          <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#7C5CFF]/15 via-[#161426] to-[#22D3EE]/10 border border-[#7C5CFF]/30 shadow-[0_10px_40px_-15px_rgba(124,92,255,0.3)]">
            <span className="text-xs font-mono text-[#A78BFA] uppercase tracking-widest block mb-2">
              Key Engineering Takeaway
            </span>
            <p className="text-base sm:text-lg text-white font-medium italic leading-relaxed">
              &ldquo;{project.learnings}&rdquo;
            </p>
          </div>
        </section>

        {/* H. CYCLICAL NEXT PROJECT NAVIGATION */}
        <footer className="pt-12 border-t border-white/[0.08]">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#8E8EA8] uppercase tracking-wider">
                Up Next in Portfolio
              </span>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7C5CFF] hover:text-[#9E86FF] transition-colors"
              >
                <span>View Case Study</span>
                <FiArrowRight size={14} />
              </Link>
            </div>

            <Link href={`/projects/${nextProject.slug}`} className="block group">
              <Card
                hoverGlow={true}
                accent="indigo"
                className="p-6 sm:p-8 border border-white/[0.1] bg-[#0E0D1A] group-hover:border-[#7C5CFF]/50 transition-all"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={nextProject.status} />
                      <span className="text-xs font-mono text-[#8E8EA8]">
                        {nextProject.category[0]}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white group-hover:text-[#C4B5FD] transition-colors">
                      {nextProject.title}
                    </h3>
                    <p className="text-sm text-[#A6A6BC] font-light max-w-xl">
                      {nextProject.oneLiner}
                    </p>
                  </div>

                  <div className="relative w-full sm:w-48 aspect-video rounded-xl overflow-hidden border border-white/[0.08] shrink-0 bg-[#141324]">
                    <Image
                      src={nextProject.cover}
                      alt={nextProject.title}
                      fill
                      sizes="192px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={BLUR_DATA_URL}
                    />
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
