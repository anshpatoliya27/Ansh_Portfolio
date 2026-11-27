import { FiCalendar, FiMapPin, FiCheck } from "react-icons/fi";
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
      eyebrow="Work History"
      title="Engineering Experience"
      description="Applying backend engineering, automation workflows, and full-stack architecture to production software."
    >
      <div className="w-full">
        <Card className="p-6 sm:p-8 md:p-10" hoverGlow={false}>
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
            <div className="space-y-1">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                Software Developer Intern
              </span>
              <h3 className="text-2xl font-bold text-zinc-50 font-space-grotesk tracking-tight">
                KitaraCloud TechLabs
              </h3>
              <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 pt-0.5">
                <FiMapPin size={12} />
                <span>Ahmedabad, Gujarat (Remote)</span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 bg-zinc-900 px-3 py-1.5 rounded-md border border-zinc-800 self-start sm:self-center shrink-0">
              <FiCalendar size={13} className="text-zinc-400" />
              <span>Summer 2026 (June – August)</span>
            </div>
          </div>

          {/* 3 Action Bullets */}
          <div className="pt-6 space-y-5">
            <ul className="space-y-3">
              {bullets.map((b, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
                >
                  <FiCheck className="text-zinc-400 shrink-0 mt-1" size={14} />
                  <span>
                    <strong className="font-semibold text-zinc-100">
                      {b.action}
                    </strong>
                    {b.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Stack */}
            <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-zinc-400 mr-1">Stack:</span>
              {[
                "Python",
                "Django",
                "React",
                "REST APIs",
                "PostgreSQL",
                "Voice Processing",
                "WhatsApp API",
              ].map((tech) => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
