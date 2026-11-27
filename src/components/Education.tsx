import { FiMapPin, FiAward, FiUsers, FiCpu } from "react-icons/fi";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import MetricPill from "@/components/ui/MetricPill";

export default function Education() {
  return (
    <Section
      id="education"
      variant="surface"
      eyebrow="Academic & Competitive Background"
      title="Education & Hackathons"
      description="Foundational computer science degree paired with competitive hackathon leadership."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">
        {/* Education Card */}
        <Card className="p-7 flex flex-col justify-between" hoverGlow={false}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                Undergraduate Degree
              </span>
              <MetricPill dot={true}>
                CGPA: 7.30 / 10.0
              </MetricPill>
            </div>

            <h3 className="text-2xl font-bold text-zinc-50 font-space-grotesk mb-1">
              Adani University
            </h3>

            <p className="text-xs font-mono text-zinc-400 flex items-center gap-1.5 mb-5">
              <FiMapPin size={13} />
              <span>Ahmedabad, Gujarat, India</span>
            </p>

            <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800/80 space-y-1.5 mb-4">
              <h4 className="text-sm font-semibold text-zinc-100 font-space-grotesk">
                B.Tech in Computer Science & Engineering
              </h4>
              <p className="text-xs font-mono text-zinc-300">
                Specialization: Artificial Intelligence & Machine Learning
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed pt-1">
                4th-year coursework in Neural Networks, Machine Learning Theory, Data Structures & Algorithms, and Distributed Systems.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 text-xs font-mono text-zinc-400">
            Adani University Faculty of Engineering & Technology
          </div>
        </Card>

        {/* Hackathon Achievement Card */}
        <Card className="p-7 flex flex-col justify-between" hoverGlow={false}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                <FiAward size={13} />
                <span>Competitive Engineering</span>
              </span>
              <MetricPill dot={true}>
                Team Leader
              </MetricPill>
            </div>

            <h3 className="text-2xl font-bold text-zinc-50 font-space-grotesk mb-1">
              Tark Shaastra · Lakshya 2.0
            </h3>

            <p className="text-xs font-mono text-zinc-400 mb-5">
              LD Engineering College · 18–19 April 2026
            </p>

            <div className="p-4 rounded-lg bg-[#09090B] border border-zinc-800/80 space-y-2 mb-4">
              <div className="flex items-center gap-2 text-zinc-100 font-semibold text-sm font-space-grotesk">
                <FiUsers className="text-zinc-400" size={14} />
                <span>36-Hour Sprint Execution</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Led a multidisciplinary engineering team to architect, train, and deliver <strong className="text-zinc-100 font-medium">ResolveX</strong> — an automated complaint classification engine with live sub-1.2s LLM inference.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs font-mono text-zinc-300">
                <FiCpu size={13} className="text-zinc-400" />
                <span>React + Flask + PostgreSQL + Groq LLaMA</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80 text-xs font-mono text-zinc-400">
            Demonstrated live at LD Engineering College
          </div>
        </Card>
      </div>
    </Section>
  );
}
