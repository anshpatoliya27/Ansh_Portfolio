"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";
import { projects, ProjectStatus } from "@/data/projects";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import ImageFrame from "@/components/ui/ImageFrame";
import TechBadge from "@/components/ui/TechBadge";
import MetricPill from "@/components/ui/MetricPill";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzE0MTMyNCIvPjwvc3ZnPg==";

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
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border ${style.container}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot} animate-pulse`} />
      {status}
    </span>
  );
}

export default function Projects() {
  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);
  const moreProjects = useMemo(() => projects.filter((p) => !p.featured), []);

  // Compute available unique categories across more projects
  const categories = useMemo(() => {
    const set = new Set<string>();
    moreProjects.forEach((p) => {
      p.category.forEach((c) => set.add(c));
    });
    return ["All", ...Array.from(set)];
  }, [moreProjects]);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredMoreProjects = useMemo(() => {
    if (selectedCategory === "All") return moreProjects;
    return moreProjects.filter((p) => p.category.includes(selectedCategory));
  }, [moreProjects, selectedCategory]);

  return (
    <div id="projects" className="w-full">
      {/* 1. FEATURED PROJECTS SECTION */}
      <Section
        eyebrow="Flagship Systems"
        title={
          <span>
            Featured <span className="text-[#7C5CFF]">AI & ML</span> Projects
          </span>
        }
        description="Core architectures spanning multi-agent financial intelligence, real-time computer vision desktop control, and enterprise LLM complaint triage."
        variant="glow-indigo"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="space-y-12 sm:space-y-16"
        >
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.slug}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: "easeOut" },
                },
              }}
            >
              <Card
                hoverGlow={true}
                accent={idx === 1 ? "cyan" : "indigo"}
                className="p-6 sm:p-8 md:p-10 border border-white/[0.1] bg-[#0E0D1A]/90 overflow-hidden group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Visual Cover (16:10 ImageFrame) */}
                  <div className="lg:col-span-7 w-full order-1">
                    <ImageFrame
                      title={`${project.title.toLowerCase()} // architecture`}
                      url={project.links.live || undefined}
                      aspect="16:10"
                      className="w-full shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
                    >
                      <Image
                        src={project.cover}
                        alt={`${project.title} - system architecture and interface overview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                        priority={idx === 0}
                        loading={idx === 0 ? "eager" : "lazy"}
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                      />
                    </ImageFrame>
                  </div>

                  {/* Information & Metrics */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6 order-2">
                    <div className="space-y-4">
                      {/* Header: Status + Category */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <StatusBadge status={project.status} />
                        <span className="text-xs font-mono text-[#8E8EA8] tracking-wide">
                          {project.year} · {project.role}
                        </span>
                      </div>

                      {/* Title & One-Liner */}
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white tracking-tight">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-[#C8C8DC] text-sm sm:text-base leading-relaxed font-light">
                          {project.oneLiner}
                        </p>
                      </div>

                      {/* 3 Metrics Pills */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.metrics.map((m, mIdx) => (
                          <MetricPill
                            key={m.label}
                            variant={mIdx === 0 ? "primary" : mIdx === 1 ? "cyan" : "neutral"}
                          >
                            <span className="font-semibold text-white">
                              <AnimatedCounter value={m.value} />
                            </span>
                            <span className="text-[#8E8EA8]"> {m.label}</span>
                          </MetricPill>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.techStack.map((tech) => (
                          <TechBadge key={tech} variant="default">
                            {tech}
                          </TechBadge>
                        ))}
                      </div>
                    </div>

                    {/* Actions: Case Study, GitHub (if not null), Live Demo (if not null) */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                      <Button
                        variant="primary"
                        size="sm"
                        href={`/projects/${project.slug}`}
                        icon={<FiArrowRight className="transition-transform group-hover:translate-x-0.5" />}
                      >
                        Case Study
                      </Button>

                      {project.links.github && (
                        <Button
                          variant="secondary"
                          size="sm"
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={<FiGithub size={14} />}
                        >
                          GitHub
                        </Button>
                      )}

                      {project.links.live && (
                        <Button
                          variant="secondary"
                          size="sm"
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={<FiExternalLink size={14} />}
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* 2. MORE PROJECTS SECTION */}
      <Section
        id="more-projects"
        eyebrow="Full Portfolio"
        title={
          <span>
            More <span className="text-[#22D3EE]">Engineered</span> Projects
          </span>
        }
        description="Full-stack consumer SaaS, simulated trading cockpit, computer vision classification, and hackathon pricing engines."
        variant="surface"
      >
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] ${
                  isActive
                    ? "bg-[#7C5CFF] text-white border-[#9E86FF]/50 shadow-[0_0_15px_rgba(124,92,255,0.4)]"
                    : "bg-[#141324] text-[#A6A6BC] hover:text-white border-white/[0.08] hover:border-white/20"
                }`}
                aria-pressed={isActive}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredMoreProjects.map((project, pIdx) => {
            const isLast = pIdx === filteredMoreProjects.length - 1;
            const isOddTotal = filteredMoreProjects.length % 2 !== 0;
            return (
              <motion.div
                key={project.slug}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: "easeOut" },
                  },
                }}
                className={`h-full ${isLast && isOddTotal ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <Card
                  hoverGlow={true}
                  accent="indigo"
                  className="p-5 h-full flex flex-col justify-between border border-white/[0.08] bg-[#0E0D1A]/70 group"
                >
                  <div className="space-y-4">
                    {/* Small Cover Image */}
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/[0.08] bg-[#141324]">
                      <Image
                        src={project.cover}
                        alt={`${project.title} - application interface preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={BLUR_DATA_URL}
                      />
                      <div className="absolute top-2.5 right-2.5 z-10">
                        <StatusBadge status={project.status} />
                      </div>
                    </div>

                    {/* Content */}
                    <div>
                      <h4 className="text-xl font-bold font-space-grotesk text-white group-hover:text-[#C4B5FD] transition-colors">
                        <Link href={`/projects/${project.slug}`} className="hover:underline">
                          {project.title}
                        </Link>
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-[#A6A6BC] leading-relaxed line-clamp-2">
                        {project.oneLiner}
                      </p>
                    </div>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <TechBadge key={tech} variant="default" className="text-xs py-0.5 px-2">
                          {tech}
                        </TechBadge>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="text-xs font-mono text-[#8E8EA8] self-center">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between gap-3 pt-5 mt-4 border-t border-white/[0.06]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7C5CFF] hover:text-[#9E86FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded px-1.5 py-0.5"
                    >
                      <span>Case Study</span>
                      <FiArrowRight size={13} />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#171628] text-[#A6A6BC] hover:text-white border border-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                          title="GitHub Repository"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <FiGithub size={14} />
                        </a>
                      )}

                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#171628] text-[#22D3EE] hover:text-white border border-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                          title="Live Product"
                          aria-label={`${project.title} Live product deployment`}
                        >
                          <FiExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>
    </div>
  );
}
