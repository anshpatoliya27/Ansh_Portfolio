import { FiMapPin, FiAward, FiUsers, FiCpu } from "react-icons/fi";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import MetricPill from "@/components/ui/MetricPill";

export default function Education() {
  return (
    <Section
      id="education"
      variant="default"
      eyebrow="Academic & Competitive Background"
      title="Education & Hackathons"
      description="Foundational computer science degree paired with competitive hackathon leadership."
    >
      {/* One compact combined row: Education on left, Hackathon on right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Education Card (The ONLY place CGPA appears!) */}
        <Card className="p-8 flex flex-col justify-between" accent="indigo">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#A78BFA] uppercase tracking-wider">
                Undergraduate Degree
              </span>
              <MetricPill variant="cyan" dot={true}>
                CGPA: 7.30 / 10.0
              </MetricPill>
            </div>

            <h3 className="text-2xl font-bold text-white font-space-grotesk mb-1">
              Adani University
            </h3>
            
            <p className="text-xs font-mono text-[#8E8EA8] flex items-center gap-1.5 mb-4">
              <FiMapPin size={13} className="text-[#22D3EE]" />
              <span>Ahmedabad, Gujarat, India</span>
            </p>

            <div className="p-4 rounded-xl bg-[#0D0C17] border border-white/[0.04] space-y-1.5 mb-4">
              <h4 className="text-sm font-bold text-white font-space-grotesk">
                B.Tech in Computer Science & Engineering
              </h4>
              <p className="text-xs font-mono text-[#A78BFA]">
                Specialization: Artificial Intelligence & Machine Learning
              </p>
              <p className="text-sm text-[#B0B0C4] font-light leading-relaxed pt-1">
                4th-year coursework in Neural Networks, Machine Learning Theory, Data Structures & Algorithms, and Distributed Systems.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-[#8E8EA8]">
            Adani University Faculty of Engineering & Technology
          </div>
        </Card>

        {/* Hackathon Achievement Card */}
        <Card className="p-8 flex flex-col justify-between" accent="cyan">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider flex items-center gap-1.5">
                <FiAward size={13} />
                <span>Competitive Engineering</span>
              </span>
              <MetricPill variant="primary" dot={true}>
                Team Leader
              </MetricPill>
            </div>

            <h3 className="text-2xl font-bold text-white font-space-grotesk mb-1">
              Tark Shaastra · Lakshya 2.0
            </h3>

            <p className="text-xs font-mono text-[#8E8EA8] mb-4">
              LD Engineering College · 18–19 April 2026
            </p>

            <div className="p-4 rounded-xl bg-[#0D0C17] border border-white/[0.04] space-y-2 mb-4">
              <div className="flex items-center gap-2 text-white font-bold text-sm font-space-grotesk">
                <FiUsers className="text-[#A78BFA]" size={15} />
                <span>36-Hour Sprint Execution</span>
              </div>
              <p className="text-sm text-[#B0B0C4] font-light leading-relaxed">
                Led a multidisciplinary engineering team to architect, train, and deliver <strong className="text-white font-medium">ResolveX</strong> — an automated complaint classification engine with live sub-1.2s LLM inference.
              </p>
              <div className="flex items-center gap-2 pt-1 text-xs font-mono text-[#22D3EE]">
                <FiCpu size={13} />
                <span>React + Flask + PostgreSQL + Groq LLaMA</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-[#8E8EA8]">
            Demonstrated live at LD Engineering College
          </div>
        </Card>

      </div>
    </Section>
  );
}
