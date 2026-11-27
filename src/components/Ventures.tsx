"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import MetricPill from "@/components/ui/MetricPill";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzE0MTMyNCIvPjwvc3ZnPg==";

// Projects appearing in Featured/More projects (PaperTradex & Qrunch) have their "Live" button in Projects to eliminate duplication.
const ventures = [
  {
    name: "SitePeak",
    domain: "sitepeak.in",
    url: "https://sitepeak.in",
    thumbnail: "/images/ventures/sitepeak.webp",
    oneLiner: "Technology agency delivering high-speed web platforms, AI workflow automation, and SEO indexing.",
    badge: "Active Agency",
    accent: "indigo" as const,
  },
  {
    name: "RiseLoop",
    domain: "riseloop.site",
    url: "https://riseloop.site",
    thumbnail: "/images/ventures/riseloop.webp",
    oneLiner: "Minimalist habit formation web application featuring single-tap check-ins and streak momentum loops.",
    badge: "Live Product",
    accent: "cyan" as const,
  },
  {
    name: "GreenLab Diamonds",
    domain: "greenlab.diamonds",
    url: "https://greenlab.diamonds",
    thumbnail: "/images/ventures/greenlab.webp",
    oneLiner: "E-commerce catalog and interactive diamond education platform for a sustainable diamond enterprise.",
    badge: "Commercial Client",
    accent: "indigo" as const,
  },
  {
    name: "Kekiz by Khushi",
    domain: "kekizbykhushi.online",
    url: "https://kekizbykhushi.online",
    thumbnail: "/images/ventures/kekiz.webp",
    oneLiner: "Digital ordering catalog and custom menu showcase developed for an artisanal bakery brand.",
    badge: "Commercial Client",
    accent: "cyan" as const,
  },
];

export default function Ventures() {
  return (
    <Section
      id="ventures"
      variant="surface"
      eyebrow="Commercial & Live Deployments"
      title={
        <span>
          Ventures & <span className="text-[#22D3EE]">Live Products</span>
        </span>
      }
      description="Independent web products and client platforms operating live on custom production domains."
    >
      {/* Compact One-Row of Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {ventures.map((v) => (
          <motion.div
            key={v.domain}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: "easeOut" },
              },
            }}
            className="h-full"
          >
            <Card
              accent={v.accent}
              hoverGlow={true}
              className="p-4 sm:p-5 h-full flex flex-col justify-between border border-white/[0.08] bg-[#0E0D1A]/85 group"
            >
              <div className="space-y-3.5">
                {/* Thumbnail Container */}
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08] bg-[#141324]">
                  <Image
                    src={v.thumbnail}
                    alt={`${v.name} live application screenshot on ${v.domain}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 transition-transform duration-500 ease-out"
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <MetricPill
                      variant={v.accent === "cyan" ? "cyan" : "primary"}
                      className="text-xs py-0.5 px-2 bg-[#0A0A0F]/85 backdrop-blur-md"
                    >
                      {v.badge}
                    </MetricPill>
                  </div>
                </div>

                {/* Title & Domain */}
                <div>
                  <h3 className="text-lg font-bold font-space-grotesk text-white group-hover:text-[#C4B5FD] transition-colors">
                    {v.name}
                  </h3>
                  <span className="text-xs font-mono text-[#22D3EE] block">
                    {v.domain}
                  </span>
                </div>

                {/* One-Line Description (No paragraph text) */}
                <p className="text-xs sm:text-sm text-[#A6A6BC] font-light leading-relaxed line-clamp-2">
                  {v.oneLiner}
                </p>
              </div>

              {/* Visit Link Action */}
              <div className="pt-3.5 mt-3.5 border-t border-white/[0.06]">
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs font-mono text-[#7C5CFF] group-hover:text-[#9E86FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded p-1"
                  aria-label={`Visit ${v.name} live platform at ${v.domain}`}
                >
                  <span>Visit {v.name}</span>
                  <FiExternalLink
                    size={13}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
