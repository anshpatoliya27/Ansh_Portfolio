"use client";

import { useState } from "react";
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCopy, FiCheck, FiArrowUpRight, FiAlertCircle, FiLoader } from "react-icons/fi";
import { sendContactEmail } from "@/app/actions/contact";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("anshpatoliya8@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("loading");
    setStatusMessage("");

    try {
      const res = await sendContactEmail(formData);
      if (res.success) {
        setStatus("success");
        setStatusMessage(res.message || "Thank you! I will respond to your inquiry shortly.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setStatusMessage(res.error || "Failed to send message. Please email directly.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("An unexpected error occurred. Please email directly.");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's work together."
      description="Available for full-time AI engineering, machine learning systems, and full-stack software roles."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct channels */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-6" hoverGlow={false}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Direct Email</span>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1.5 py-0.5"
              >
                {copied ? (
                  <>
                    <FiCheck size={13} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href="mailto:anshpatoliya8@gmail.com"
              className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-lg p-1"
            >
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 group-hover:border-zinc-600 transition-colors">
                <FiMail size={17} />
              </div>
              <p className="text-zinc-100 font-medium text-sm group-hover:text-white transition-colors">
                anshpatoliya8@gmail.com
              </p>
            </a>
          </Card>

          {/* Social Links */}
          <div className="grid grid-cols-3 gap-3">
            <a
              href="https://www.linkedin.com/in/ansh-patoliya-755345359/"
              target="_blank"
              rel="noreferrer"
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-xl"
            >
              <Card className="p-4 flex items-center justify-center gap-2">
                <FiLinkedin size={15} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  LinkedIn
                </span>
              </Card>
            </a>

            <a
              href="https://github.com/anshpatoliya27"
              target="_blank"
              rel="noreferrer"
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-xl"
            >
              <Card className="p-4 flex items-center justify-center gap-2">
                <FiGithub size={15} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  GitHub
                </span>
              </Card>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-xl"
            >
              <Card className="p-4 flex items-center justify-center gap-2">
                <FiArrowUpRight size={15} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Resume
                </span>
              </Card>
            </a>
          </div>
        </div>

        {/* Right Column: Clean Form */}
        <div className="lg:col-span-7">
          <Card className="p-7 sm:p-8" hoverGlow={false}>
            <h3 className="text-xl font-bold text-zinc-50 mb-1 font-space-grotesk">
              Send Direct Message
            </h3>
            <p className="text-xs text-zinc-400 font-mono mb-6">
              Direct inbox delivery to Ansh Patoliya.
            </p>

            {status === "success" ? (
              <div className="p-6 rounded-lg bg-[#09090B] border border-zinc-800 text-center space-y-2.5">
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-emerald-400 mx-auto">
                  <FiCheck size={18} />
                </div>
                <h4 className="text-base font-bold text-zinc-50 font-space-grotesk">Message Dispatched</h4>
                <p className="text-sm text-zinc-400">{statusMessage}</p>
                <div className="pt-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setStatus("idle")}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="p-3.5 rounded-lg bg-red-950/40 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                    <FiAlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                    <p>{statusMessage}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-300 mb-1.5">
                      Name / Organization
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      disabled={status === "loading"}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 text-sm font-mono transition-colors disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      disabled={status === "loading"}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 text-sm font-mono transition-colors disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    disabled={status === "loading"}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Discuss roles, engineering projects, or collaborations..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 text-sm font-mono transition-colors resize-none disabled:opacity-50"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={status === "loading"}
                  className="w-full"
                  icon={status === "loading" ? <FiLoader size={14} className="animate-spin" /> : <FiSend size={13} />}
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>

      {/* Semantic Footer Landmark */}
      <footer
        role="contentinfo"
        className="mt-20 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400"
      >
        <p>© {new Date().getFullYear()} Ansh Patoliya · AI Engineer & Software Builder</p>
        <span>Adani University, Ahmedabad</span>
      </footer>
    </Section>
  );
}
