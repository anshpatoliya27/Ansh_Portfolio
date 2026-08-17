"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiInstagram, FiGithub, FiSend, FiCopy, FiCheck, FiDownload, FiArrowUpRight } from "react-icons/fi";

const targetOpportunities = [
  "AI Engineering & Machine Learning Roles",
  "Full-Stack AI Software Engineering",
  "AI SaaS & Startup Collaborations",
  "Hackathon & Competitive Engineering",
  "Consulting & Technical Prototyping",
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
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-brand-cyan/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-purple/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
              GET IN TOUCH // OPPORTUNITIES
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Have an AI Problem Worth Solving? <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
                Let&apos;s Build Something Intelligent.
              </span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
              Open for AI engineering opportunities, full-stack software development, startup collaborations, and high-impact technical challenges.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels & Opportunities */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Email Card with Quick Copy */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Primary Email</span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 text-xs font-mono text-brand-cyan hover:text-white transition-colors"
                >
                  {copied ? (
                    <>
                      <FiCheck size={13} className="text-brand-emerald" />
                      <span className="text-brand-emerald">Copied!</span>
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
                className="flex items-center gap-4 group/mail"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan group-hover/mail:scale-110 transition-transform shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                  <FiMail size={22} />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400">Direct Inquiries</span>
                  <p className="text-white font-space-grotesk font-bold text-base sm:text-lg group-hover/mail:text-brand-cyan transition-colors">
                    anshpatoliya8@gmail.com
                  </p>
                </div>
              </a>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://www.linkedin.com/in/ansh-patoliya-755345359/"
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-3.5 hover:border-brand-purple/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple group-hover:scale-110 transition-transform">
                  <FiLinkedin size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Connect</span>
                  <p className="text-sm font-space-grotesk font-bold text-white group-hover:text-brand-purple transition-colors">
                    LinkedIn
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/anshpatoliya27"
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-3.5 hover:border-brand-cyan/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                  <FiGithub size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Inspect Code</span>
                  <p className="text-sm font-space-grotesk font-bold text-white group-hover:text-brand-cyan transition-colors">
                    GitHub
                  </p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/ansh______27_/"
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center gap-3.5 hover:border-pink-500/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
                  <FiInstagram size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Social</span>
                  <p className="text-sm font-space-grotesk font-bold text-white group-hover:text-pink-500 transition-colors">
                    Instagram
                  </p>
                </div>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="glass-card rounded-2xl p-5 flex items-center gap-3.5 hover:border-brand-emerald/40 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald group-hover:scale-110 transition-transform">
                  <FiDownload size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Credentials</span>
                  <p className="text-sm font-space-grotesk font-bold text-white group-hover:text-brand-emerald transition-colors">
                    Resume PDF
                  </p>
                </div>
              </a>
            </div>

            {/* Target Collaboration Scope */}
            <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Active Areas of Interest:
              </h4>
              <ul className="space-y-1.5 text-xs font-mono text-gray-300">
                {targetOpportunities.map((op, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald"></span>
                    <span>{op}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Transmission Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-glow rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl">
              <h3 className="text-2xl font-bold font-space-grotesk text-white mb-2">
                Send Direct Message
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-mono mb-8">
                Initiate a conversation about your technical challenges or team opportunities.
              </p>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/30 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-brand-emerald/20 flex items-center justify-center text-brand-emerald mx-auto">
                    <FiCheck size={24} />
                  </div>
                  <h4 className="text-lg font-space-grotesk font-bold text-white">
                    Message Dispatched Successfully
                  </h4>
                  <p className="text-sm font-mono text-gray-300">
                    Thank you for reaching out. I will respond to your message promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                      Your Name / Organization
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Connor / Anthropic"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan/60 focus:bg-white/[0.05] transition-all font-mono text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@company.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-brand-purple/60 focus:bg-white/[0.05] transition-all font-mono text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-gray-400 mb-2 uppercase tracking-wider">
                      Message / Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about the problem you want to solve, the role, or the project idea..."
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-brand-cyan/60 focus:bg-white/[0.05] transition-all font-mono text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full group py-4 bg-white text-black font-space-grotesk font-bold text-sm tracking-wide rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <FiSend size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-28 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <p>© {new Date().getFullYear()} ANSH PATOLIYA. AI ENGINEER & SOFTWARE BUILDER.</p>
          <div className="flex items-center gap-4">
            <span>ADANI UNIVERSITY, AHMEDABAD</span>
            <span className="text-brand-emerald flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
              All Systems Operational
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
