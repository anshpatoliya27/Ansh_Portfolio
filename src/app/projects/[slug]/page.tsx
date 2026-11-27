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
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzExMTExNCIvPjwvc3ZnPg==";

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
  const getDotColor = () => {
    switch (status) {
      case "Shipped":
        return "bg-emerald-400";
      case "Live":
        return "bg-emerald-400";
      case "Prototype":
        return "bg-zinc-400";
      case "Concept":
        return "bg-amber-400";
    }
  };

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-zinc-200 bg-[#09090B] border border-zinc-800">
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} />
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
    <div className="min-h-screen bg-[#09090B] text-zinc-100 selection:bg-zinc-700 selection:text-white pb-24">
      {/* Top Sticky Navigation Bar */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#09090B]/90 border-b border-zinc-800/80">
        <div className="max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-mono text-zinc-400 hover:text-zinc-100 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1 py-0.5"
          >
            <FiArrowLeft
              size={16}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-mono text-zinc-400">
              {project.category.join(" · ")}
            </span>
            <StatusBadge status={project.status} />
          </div>
        </div>
      </nav>

      {/* Main Content Container */}
      <main id="main-content" tabIndex={-1} className="max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-12 sm:pt-16 space-y-16 sm:space-y-20 focus:outline-none">
        {/* A. HERO SECTION */}
        <header className="space-y-8">
          <div className="space-y-3 max-w-5xl">
            <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block">
              {`${project.year} · ${project.role}`}
            </span>

            <h1 className="text-3xl sm:text-5xl font-bold font-space-grotesk tracking-tight text-zinc-50">
              {project.title}
            </h1>

            <p className="text-base sm:text-xl text-zinc-400 leading-relaxed">
              {project.oneLiner}
            </p>
          </div>

          {/* Metrics & Links Bar */}
          <div className="flex flex-wrap items-center justify-between gap-6 p-5 sm:p-6 rounded-xl bg-[#111114] border border-zinc-800">
            <div className="flex flex-wrap gap-2.5">
              {project.metrics.map((m) => (
                <MetricPill key={m.label}>
                  <span className="font-semibold text-zinc-100">
                    <AnimatedCounter value={m.value} />
                  </span>
                  <span className="text-zinc-400"> {m.label}</span>
                </MetricPill>
              ))}
            </div>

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
            <span className="text-xs font-mono text-zinc-400 mr-1">Stack:</span>
            {project.techStack.map((tech) => (
              <TechBadge key={tech}>{tech}</TechBadge>
            ))}
          </div>

          {/* Cover Image */}
          <div className="w-full pt-2">
            <ImageFrame
              title={`${project.title.toLowerCase()} // system overview`}
              url={project.links.live || undefined}
              aspect="16:10"
              className="w-full"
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
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card hoverGlow={false} className="p-7 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <FiAlertCircle size={15} />
              <span>The Problem</span>
            </div>
            <h2 className="text-xl font-bold font-space-grotesk text-zinc-50">
              Engineering Challenge
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {project.problem}
            </p>
          </Card>

          <Card hoverGlow={false} className="p-7 sm:p-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <FiCheckCircle size={15} />
              <span>The Solution</span>
            </div>
            <h2 className="text-xl font-bold font-space-grotesk text-zinc-50">
              System Architecture & Implementation
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {project.solution}
            </p>
          </Card>
        </section>

        {/* D. VISUAL ARCHITECTURE WORKFLOW DIAGRAM */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-widest">
              <FiLayers size={14} />
              <span>System Data Flow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-zinc-50">
              Technical Architecture & Pipeline
            </h2>
          </div>

          <ArchitectureDiagram steps={project.architecture} />
        </section>

        {/* INTERACTIVE VIDEO DEMONSTRATION */}
        {project.demoVideo && (
          <section className="space-y-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-widest">
                <FiPlay size={14} />
                <span>Interactive Demo</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-zinc-50">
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
        )}

        {/* E. GALLERY */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="space-y-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-widest">
                <FiCpu size={14} />
                <span>Interface & Artifacts</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-zinc-50">
                Application Gallery & Verification
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((imgUrl, gIdx) => (
                <div
                  key={gIdx}
                  className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-[#111114] group"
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

        {/* F. CHALLENGES AND RESULTS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card hoverGlow={false} className="p-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <FiAlertCircle size={15} />
              <span>Technical Hurdles</span>
            </div>
            <h3 className="text-xl font-bold font-space-grotesk text-zinc-50">
              Challenges Overcome
            </h3>
            <ul className="space-y-3.5">
              {project.challenges.map((c, cIdx) => (
                <li key={cIdx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-2 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card hoverGlow={false} className="p-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <FiTrendingUp size={15} />
              <span>Verified Results</span>
            </div>
            <h3 className="text-xl font-bold font-space-grotesk text-zinc-50">
              Measured Outcomes
            </h3>
            <ul className="space-y-3.5">
              {project.results.map((r, rIdx) => (
                <li key={rIdx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed">
                  <FiCheckCircle size={15} className="text-emerald-400 mt-0.5 shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* G. LEARNINGS */}
        <section>
          <div className="p-7 sm:p-8 rounded-xl bg-[#111114] border border-zinc-800">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
              Key Engineering Takeaway
            </span>
            <p className="text-base sm:text-lg text-zinc-100 font-medium leading-relaxed">
              &ldquo;{project.learnings}&rdquo;
            </p>
          </div>
        </section>

        {/* H. CYCLICAL NEXT PROJECT NAVIGATION */}
        <footer className="pt-12 border-t border-zinc-800">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                Up Next in Portfolio
              </span>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <span>View Case Study</span>
                <FiArrowRight size={14} />
              </Link>
            </div>

            <Link href={`/projects/${nextProject.slug}`} className="block group">
              <Card className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={nextProject.status} />
                      <span className="text-xs font-mono text-zinc-400">
                        {nextProject.category[0]}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-zinc-100 group-hover:text-white transition-colors">
                      {nextProject.title}
                    </h3>
                    <p className="text-sm text-zinc-400 max-w-xl">
                      {nextProject.oneLiner}
                    </p>
                  </div>

                  <div className="relative w-full sm:w-48 aspect-video rounded-lg overflow-hidden border border-zinc-800 shrink-0 bg-[#09090B]">
                    <Image
                      src={nextProject.cover}
                      alt={nextProject.title}
                      fill
                      sizes="192px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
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
