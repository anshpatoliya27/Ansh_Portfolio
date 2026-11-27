import { ImageResponse } from "next/og";
import { getProjectBySlug, projects } from "@/data/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title || "Technical Case Study";
  const oneLiner = project?.oneLiner || "Engineering deep dive and technical architecture.";
  const role = project ? `${project.year} · ${project.role}` : "AI Project";
  const tags = project?.techStack.slice(0, 5) || ["Python", "AI", "Full-Stack"];

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 80px",
          backgroundColor: "#0A0A0F",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(124, 92, 255, 0.32) 0%, transparent 60%), radial-gradient(circle at 85% 85%, rgba(34, 211, 238, 0.24) 0%, transparent 55%)",
          color: "#F4F4F8",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "10px",
                backgroundColor: "#18172A",
                border: "2px solid #7C5CFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              AP
            </div>
            <div style={{ display: "flex", fontSize: "20px", color: "#A6A6BC" }}>
              Ansh Patoliya // Case Study
            </div>
          </div>
          <div
            style={{
              display: "flex",
              padding: "6px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(124, 92, 255, 0.2)",
              border: "1px solid rgba(124, 92, 255, 0.4)",
              color: "#C4B5FD",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            {role}
          </div>
        </div>

        {/* Center Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "56px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              lineHeight: 1.15,
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#D4D4E5",
              maxWidth: "960px",
              lineHeight: 1.45,
            }}
          >
            {oneLiner}
          </div>
        </div>

        {/* Tech Stack Chips at bottom */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#22D3EE",
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: "18px", color: "#8E8EA8" }}>
            anshpatoliya.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
