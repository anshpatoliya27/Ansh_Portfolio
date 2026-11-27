import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

// Build check: Verify public/resume.pdf exists
const resumePath = path.join(process.cwd(), "public", "resume.pdf");
if (!fs.existsSync(resumePath)) {
  console.warn("\n[WARN] public/resume.pdf is missing! TODO: Place the actual resume PDF at public/resume.pdf\n");
} else {
  console.log("\n[INFO] Verified public/resume.pdf is present.\n");
}

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
