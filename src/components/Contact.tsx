"use client";

import { useState } from "react";
import { FiMail, FiLinkedin, FiInstagram, FiGithub, FiSend, FiCopy, FiCheck, FiDownload } from "react-icons/fi";

const targetAreas = [
  "AI Engineering & Machine Learning Roles",
  "Full-Stack AI Software Engineering",
  "AI SaaS & Startup Collaborations",
  "Hackathon & Competitive Engineering",
  "Technical Consulting & Prototyping",
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("anshpatoliya8@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Have an AI problem worth solving? <br />
            <span className="text-zinc-400">Let&apos;s build together.</span>
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Open for AI engineering opportunities, full-stack software development, startup collaborations, and high-impact technical challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="apple-card p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">Direct Email</span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <FiCheck size={12} className="text-white" />
                      <span className="text-white">Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="mailto:anshpatoliya8@gmail.com"
                className="flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
                  <FiMail size={18} />
                </div>
                <div>
                  <p className="text-white font-medium text-sm group-hover:text-zinc-300 transition-colors">
                    anshpatoliya8@gmail.com
                  </p>
                </div>
              </a>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://www.linkedin.com/in/ansh-patoliya-755345359/"
                target="_blank"
                rel="noreferrer"
                className="apple-card p-4 flex items-center gap-3 hover:border-zinc-700 transition-colors group"
              >
                <FiLinkedin size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  LinkedIn
                </span>
              </a>

              <a
                href="https://github.com/anshpatoliya27"
                target="_blank"
                rel="noreferrer"
                className="apple-card p-4 flex items-center gap-3 hover:border-zinc-700 transition-colors group"
              >
                <FiGithub size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  GitHub
                </span>
              </a>

              <a
                href="https://www.instagram.com/ansh______27_/"
                target="_blank"
                rel="noreferrer"
                className="apple-card p-4 flex items-center gap-3 hover:border-zinc-700 transition-colors group"
              >
                <FiInstagram size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Instagram
                </span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="apple-card p-4 flex items-center gap-3 hover:border-zinc-700 transition-colors group"
              >
                <FiDownload size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Resume
                </span>
              </a>
            </div>

            {/* Target Areas */}
            <div className="apple-card p-6 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Active Areas of Interest:
              </h4>
              <ul className="space-y-1 text-xs text-zinc-400 font-light">
                {targetAreas.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7">
            <div className="apple-card p-8 sm:p-10">
              <h3 className="text-xl font-bold text-white mb-1">
                Send Direct Message
              </h3>
              <p className="text-xs text-zinc-500 font-mono mb-6">
                Direct inquiry to Ansh Patoliya.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/10 text-center space-y-2">
                  <FiCheck size={20} className="text-white mx-auto" />
                  <h4 className="text-sm font-bold text-white">Message Dispatched</h4>
                  <p className="text-xs text-zinc-400">Thank you. I will respond to your inquiry shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Connor"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/[0.08] text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 text-xs font-mono transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/[0.08] text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 text-xs font-mono transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discuss project requirements, roles, or ideas..."
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/[0.08] text-white placeholder-zinc-700 focus:outline-none focus:border-white/30 text-xs font-mono transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-white text-black font-medium text-xs tracking-wide rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <FiSend size={13} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>© {new Date().getFullYear()} Ansh Patoliya. AI Engineer & Software Builder.</p>
          <div className="flex items-center gap-4">
            <span>Adani University, Ahmedabad</span>
          </div>
        </div>
      </div>
    </section>
  );
}
