import { FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import TechBadge from "@/components/ui/TechBadge";

const bullets = [
  {
    action: "Developed",
    text: " a voice-enabled POS billing and inventory management system using Python and Django, enabling real-time invoice generation and inventory updates via voice commands.",
  },
  {
    action: "Integrated",
    text: " WhatsApp Business API automation to automatically deliver generated PDF invoices and payment confirmations to customers upon checkout.",
  },
  {
    action: "Architected",
    text: " secure REST API endpoints connecting a responsive React frontend with a PostgreSQL database for multi-store transaction tracking.",
  },
];

export default function Experience() {
  return (
    <Section
      id="experience"
      variant="glow-cyan"
      eyebrow="Work History"
      title="Engineering Experience"
      description="Applying machine learning, backend frameworks, and full-stack architecture to production codebases."
    >
      <div className="max-w-4xl mx-auto">
        <Card className="p-6 sm:p-8 md:p-10 border border-white/[0.1] bg-[#0E0D1A]" accent="cyan">
          {/* Header Row: Role, Company, Location & Dates */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
                <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider">
                  Software Developer Intern
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-space-grotesk tracking-tight">
                KitaraCloud TechLabs
              </h3>
              <div className="flex items-center gap-2 text-xs font-mono text-[#8E8EA8] pt-0.5">
                <FiMapPin size={12} className="text-[#8E8EA8]" />
                <span>Ahmedabad, Gujarat (Remote)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-[#C4B5FD] bg-[#7C5CFF]/15 px-3.5 py-1.5 rounded-full border border-[#7C5CFF]/30 self-start sm:self-center shrink-0">
              <FiCalendar size={13} className="text-[#7C5CFF]" />
              <span>Summer 2026 (June – August)</span>
            </div>
          </div>

          {/* Body: 3 Specific Action Bullets */}
          <div className="pt-6 space-y-6">
            <div className="space-y-3.5">
              {bullets.map((b, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#141324] border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                >
                  <FiCheckCircle
                    className="text-[#22D3EE] shrink-0 mt-0.5"
                    size={16}
                  />
                  <p className="text-xs sm:text-sm text-[#D4D4E5] font-light leading-relaxed">
                    <strong className="font-semibold text-white font-mono">
                      {b.action}
                    </strong>
                    {b.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Technologies Used */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[#8E8EA8] mr-1">Tools & Stack:</span>
              {[
                "Python",
                "Django",
                "React",
                "REST APIs",
                "PostgreSQL",
                "Voice Processing",
                "WhatsApp API",
              ].map((tech) => (
                <TechBadge key={tech} variant="cyan">
                  {tech}
                </TechBadge>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
