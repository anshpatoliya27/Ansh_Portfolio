import { ImageResponse } from "next/og";

export const alt = "Ansh Patoliya · AI Engineer & Software Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
            "radial-gradient(circle at 25% 25%, rgba(124, 92, 255, 0.28) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(34, 211, 238, 0.2) 0%, transparent 50%)",
          color: "#F4F4F8",
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#18172A",
                border: "2px solid #7C5CFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              AP
            </div>
            <div style={{ display: "flex", fontSize: "24px", fontWeight: 700, color: "#FFFFFF" }}>
              Ansh Patoliya
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#34D399",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Open to Full-Time Roles
          </div>
        </div>

        {/* Center Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "56px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: "#FFFFFF",
            }}
          >
            <div style={{ display: "flex" }}>I build AI products</div>
            <div style={{ display: "flex", color: "#A78BFA" }}>that ship.</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#B0B0C4",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Generative AI · Computer Vision · Full-Stack Systems · Adani University
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            fontSize: "18px",
            color: "#8E8EA8",
          }}
        >
          <div style={{ display: "flex", gap: "20px" }}>
            <span>Python</span>
            <span>•</span>
            <span>PyTorch</span>
            <span>•</span>
            <span>Next.js</span>
            <span>•</span>
            <span>FastAPI</span>
            <span>•</span>
            <span>LangGraph</span>
          </div>
          <div style={{ display: "flex", color: "#22D3EE" }}>anshpatoliya.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
