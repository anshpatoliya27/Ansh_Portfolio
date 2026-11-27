import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import TechBadge from "@/components/ui/TechBadge";

const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "HTML5 / CSS3"],
  },
  {
    category: "ML & Computer Vision",
    skills: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "OpenCV", "NumPy", "Pandas"],
  },
  {
    category: "GenAI & LLM Systems",
    skills: ["LangChain", "LangGraph", "Groq API", "Gemini API", "Vector DBs", "ChromaDB"],
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Flask", "FastAPI", "RESTful APIs", "JWT Auth"],
  },
  {
    category: "Frontend Engineering",
    skills: ["React", "Next.js", "Vite", "Tailwind CSS", "Redux", "Framer Motion"],
  },
  {
    category: "DevOps & Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Git / GitHub", "Vercel", "Render"],
  },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      variant="surface"
      eyebrow="Core Stack"
      title="Technical Competencies"
      description="Production frameworks, runtime environments, and machine learning toolkits used across shipped systems."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
        {skillGroups.map((group) => (
          <Card key={group.category} className="p-6" hoverGlow={false}>
            <h3 className="text-sm font-semibold text-zinc-100 font-space-grotesk tracking-wide mb-4 pb-2.5 border-b border-zinc-800/80">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <TechBadge key={skill}>{skill}</TechBadge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
