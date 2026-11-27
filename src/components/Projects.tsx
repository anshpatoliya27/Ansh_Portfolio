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
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzExMTExNCIvPjwvc3ZnPg==";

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
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-zinc-200 bg-[#09090B]/90 border border-zinc-800">
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} />
      {status}
    </span>
  );
}

export default function Projects() {
  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);
  const moreProjects = useMemo(() => projects.filter((p) => !p.featured), []);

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
        eyebrow="Selected Work"
        title="Featured Systems"
        description="Production architectures spanning multi-agent financial intelligence, real-time computer vision, and automated LLM triage."
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="space-y-10 sm:space-y-12"
        >
          {featuredProjects.map((project, idx) => (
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
            >
              <Card className="p-6 sm:p-8 md:p-10 group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Visual Cover (16:10 ImageFrame) */}
                  <div className="lg:col-span-7 w-full order-1">
                    <ImageFrame
                      title={`${project.title.toLowerCase()} // overview`}
                      url={project.links.live || undefined}
                      aspect="16:10"
                      className="w-full"
                    >
                      <Image
                        src={project.cover}
                        alt={`${project.title} - system architecture and interface overview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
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
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <StatusBadge status={project.status} />
                        <span className="text-xs font-mono text-zinc-400">
                          {project.year} · {project.role}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-zinc-50 tracking-tight">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-zinc-400 text-sm sm:text-base leading-relaxed">
                          {project.oneLiner}
                        </p>
                      </div>

                      {/* 3 Metrics Pills */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.metrics.map((m) => (
                          <MetricPill key={m.label}>
                            <span className="font-semibold text-zinc-100">
                              <AnimatedCounter value={m.value} />
                            </span>
                            <span className="text-zinc-400"> {m.label}</span>
                          </MetricPill>
                        ))}
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <TechBadge key={tech}>{tech}</TechBadge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800/80">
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
        eyebrow="Additional Work"
        title="More Engineered Projects"
        description="Consumer SaaS products, simulated trading platforms, habit tracking systems, and computer vision models."
        variant="surface"
      >
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
                  isActive
                    ? "bg-zinc-100 text-zinc-950 border-zinc-100 font-medium"
                    : "bg-[#111114] text-zinc-400 hover:text-zinc-100 border-zinc-800 hover:border-zinc-600"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredMoreProjects.map((project, pIdx) => {
            const isLast = pIdx === filteredMoreProjects.length - 1;
            const isOddTotal = filteredMoreProjects.length % 2 !== 0;
            return (
              <motion.div
                key={project.slug}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease: "easeOut" },
                  },
                }}
                className={`h-full ${isLast && isOddTotal ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <Card className="p-5 h-full flex flex-col justify-between group">
                  <div className="space-y-4">
                    {/* Small Cover Image */}
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-zinc-800 bg-[#09090B]">
                      <Image
                        src={project.cover}
                        alt={`${project.title} - application interface preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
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
                      <h4 className="text-lg font-bold font-space-grotesk text-zinc-100 group-hover:text-white transition-colors">
                        <Link href={`/projects/${project.slug}`} className="hover:underline">
                          {project.title}
                        </Link>
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                        {project.oneLiner}
                      </p>
                    </div>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <TechBadge key={tech} className="py-0.5 px-2">
                          {tech}
                        </TechBadge>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="text-xs font-mono text-zinc-400 self-center">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-zinc-800/80">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1 py-0.5"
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
                          className="p-1.5 rounded-md bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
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
                          className="p-1.5 rounded-md bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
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
