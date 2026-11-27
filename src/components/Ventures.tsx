"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import MetricPill from "@/components/ui/MetricPill";

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzExMTExNCIvPjwvc3ZnPg==";

// Note: RiseLoop, PaperTradex, and Qrunch live links are featured inside Projects to eliminate duplication.
const ventures = [
  {
    name: "SitePeak",
    domain: "sitepeak.in",
    url: "https://sitepeak.in",
    thumbnail: "/images/ventures/sitepeak.webp",
    oneLiner: "Technology agency delivering high-speed web platforms, AI workflow automation, and SEO indexing.",
    badge: "Active Agency",
  },
  {
    name: "GreenLab Diamonds",
    domain: "greenlab.diamonds",
    url: "https://greenlab.diamonds",
    thumbnail: "/images/ventures/greenlab.webp",
    oneLiner: "E-commerce catalog and interactive diamond education platform for a sustainable diamond enterprise.",
    badge: "Commercial Client",
  },
  {
    name: "Kekiz by Khushi",
    domain: "kekizbykhushi.online",
    url: "https://kekizbykhushi.online",
    thumbnail: "/images/ventures/kekiz.webp",
    oneLiner: "Digital ordering catalog and custom menu showcase developed for an artisanal bakery brand.",
    badge: "Commercial Client",
  },
];

export default function Ventures() {
  return (
    <Section
      id="ventures"
      eyebrow="Client & Agency Deployments"
      title="Ventures & Live Products"
      description="Independent client platforms and agency properties operating live on custom production domains."
    >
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
        className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8"
      >
        {ventures.map((v) => (
          <motion.div
            key={v.domain}
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.4, ease: "easeOut" },
              },
            }}
            className="h-full"
          >
            <Card className="p-5 h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-zinc-800 bg-[#09090B]">
                  <Image
                    src={v.thumbnail}
                    alt={`${v.name} live application screenshot on ${v.domain}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 transition-transform duration-500 ease-out"
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <MetricPill className="py-0.5 px-2 bg-[#09090B]/90">
                      {v.badge}
                    </MetricPill>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-space-grotesk text-zinc-100 group-hover:text-white transition-colors">
                    {v.name}
                  </h3>
                  <span className="text-xs font-mono text-zinc-400 block">
                    {v.domain}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                  {v.oneLiner}
                </p>
              </div>

              <div className="pt-3.5 mt-4 border-t border-zinc-800/80">
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-xs font-mono text-zinc-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1"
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
