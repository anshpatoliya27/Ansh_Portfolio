import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import TechBadge from "@/components/ui/TechBadge";

const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "HTML5 / CSS3"],
    accent: "indigo",
  },
  {
    category: "ML & Computer Vision",
    skills: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "NumPy", "Pandas"],
    accent: "cyan",
  },
  {
    category: "GenAI & LLM Systems",
    skills: ["LangChain", "LangGraph", "Groq API", "Gemini API", "Vector DBs", "ChromaDB"],
    accent: "indigo",
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI", "RESTful APIs", "JWT Auth"],
    accent: "cyan",
  },
  {
    category: "Frontend Engineering",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Redux", "Framer Motion"],
    accent: "indigo",
  },
  {
    category: "DevOps & Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Git / GitHub", "Vercel", "Render"],
    accent: "cyan",
  },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      variant="grid"
      eyebrow="Core Competencies"
      title="Technical Stack"
      description="Production frameworks, runtime environments, and machine learning toolkits evaluated across shipped systems."
    >
      {/* Compact 6-Group Tool Grid - Zero paragraphs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group) => (
          <Card
            key={group.category}
            className="p-6 flex flex-col justify-between"
            accent={group.accent as "indigo" | "cyan"}
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`w-2 h-2 rounded-full ${
                    group.accent === "cyan" ? "bg-[#22D3EE]" : "bg-[#7C5CFF]"
                  }`}
                />
                <h3 className="text-base font-bold text-white font-space-grotesk tracking-wide">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <TechBadge
                    key={skill}
                    variant={group.accent === "cyan" ? "cyan" : "primary"}
                  >
                    {skill}
                  </TechBadge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
