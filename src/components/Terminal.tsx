"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiTerminal, FiCornerDownLeft } from "react-icons/fi";

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: "welcome",
      output: (
        <div className="space-y-1 text-gray-300">
          <p className="text-brand-cyan font-bold">⚡ Ansh Patoliya // AI Engineer & Software Builder CLI v3.0</p>
          <p className="text-gray-400">Type <span className="text-brand-emerald font-semibold font-mono">help</span> to view available system commands or explore specific project telemetry.</p>
        </div>
      ),
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    let output: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-300 py-1">
            <div><span className="text-brand-cyan font-bold">about</span> - Identity & engineering philosophy</div>
            <div><span className="text-brand-cyan font-bold">projects</span> - Deployed AI & Full-Stack modules</div>
            <div><span className="text-brand-cyan font-bold">resolvex</span> - Tark Shaastra hackathon AI project</div>
            <div><span className="text-brand-cyan font-bold">skills</span> - Technical arsenal & AI workflows</div>
            <div><span className="text-brand-cyan font-bold">hackathons</span> - Competitive sprint performance</div>
            <div><span className="text-brand-cyan font-bold">journey</span> - Entrepreneurial experiments & lessons</div>
            <div><span className="text-brand-cyan font-bold">live</span> - Live production website URLs</div>
            <div><span className="text-brand-cyan font-bold">experience</span> - Kitaracloud Techlabs internship</div>
            <div><span className="text-brand-cyan font-bold">education</span> - Adani University degree details</div>
            <div><span className="text-brand-cyan font-bold">contact</span> - Direct transmission channels</div>
            <div><span className="text-brand-cyan font-bold">hire</span> - Why hire Ansh</div>
            <div><span className="text-brand-cyan font-bold">clear</span> - Clear terminal session</div>
          </div>
        );
        break;

      case "about":
        output = (
          <p className="text-gray-300 leading-relaxed text-xs sm:text-sm">
            I am <strong className="text-white">Ansh Patoliya</strong>, a 4th-year B.Tech CSE (AI & ML) student at Adani University. I don&apos;t just learn AI — I build, ship, experiment, and turn ideas into deployable software products across the full stack.
          </p>
        );
        break;

      case "resolvex":
        output = (
          <div className="space-y-1 text-xs sm:text-sm text-gray-300">
            <p><strong className="text-brand-cyan">ResolveX:</strong> AI-Powered Complaint Classification & Resolution Engine</p>
            <p>• Built during the 36-hour <strong className="text-white">Tark Shaastra · Lakshya 2.0 Hackathon</strong> at LD Engineering College.</p>
            <p>• Role: <span className="text-brand-emerald">Team Leader</span></p>
            <p>• Stack: React, Flask, PostgreSQL, Machine Learning, Groq API, Gemini AI.</p>
            <p>• Sub-second response time combining classical ML triage with fast LLM resolution drafting.</p>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-xs sm:text-sm text-gray-300">
            <p>1. <strong className="text-white">ResolveX</strong> - AI complaint classifier & resolution generator (Hackathon lead).</p>
            <p>2. <strong className="text-white">Fruit Freshness AI</strong> - CNN vision model with ~95% validation accuracy.</p>
            <p>3. <strong className="text-white">PaperTradex</strong> - Live paper trading platform (papertradex.online).</p>
            <p>4. <strong className="text-white">Creatixo</strong> - Full-stack MERN rewards & marketing platform.</p>
            <p>5. <strong className="text-white">Qrunch</strong> - AI digital QR restaurant menu SaaS concept.</p>
            <p>6. <strong className="text-white">RiseLoop</strong> - Habit formation product (riseloop.site).</p>
            <p>7. <strong className="text-white">SitePeak</strong> - Web & AI solutions initiative (sitepeak.in).</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1 text-xs sm:text-sm text-gray-300">
            <p><span className="text-brand-cyan font-bold">AI & ML:</span> Python, TensorFlow, Keras, PyTorch, Scikit-learn, CNNs, Computer Vision</p>
            <p><span className="text-brand-purple font-bold">GenAI:</span> LLMs, Prompt Eng, RAG, Vector DBs, LangChain, LangGraph, Groq, Gemini</p>
            <p><span className="text-brand-emerald font-bold">Full Stack:</span> React, Vite, Next.js, Node.js, Express, Flask, PostgreSQL, MongoDB</p>
            <p><span className="text-pink-400 font-bold">AI Workflows:</span> Cursor, Claude Code, Antigravity, Agentic Coding</p>
          </div>
        );
        break;

      case "hackathons":
        output = (
          <p className="text-gray-300 text-xs sm:text-sm">
            <strong className="text-brand-cyan">Tark Shaastra · Lakshya 2.0 Hackathon</strong> at LD Engineering College (18–19 April 2026). Served as <span className="text-brand-emerald font-bold">Team Leader</span>, architecting ResolveX under strict 36-hour sprint constraints.
          </p>
        );
        break;

      case "journey":
        output = (
          <p className="text-gray-300 text-xs sm:text-sm">
            Continuously launching experiments: <span className="text-brand-cyan">SitePeak</span> (client web/AI solutions), <span className="text-brand-purple">Qrunch</span> (restaurant menu SaaS), <span className="text-amber-400">RiseLoop</span> (habit tracking), and <span className="text-brand-emerald">PaperTradex</span> (fintech simulator). I learn by building, testing, failing forward, and iterating.
          </p>
        );
        break;

      case "live":
        output = (
          <div className="space-y-1 text-xs sm:text-sm text-gray-300">
            <p>• <a href="https://papertradex.online" target="_blank" rel="noreferrer" className="text-brand-cyan underline">papertradex.online</a> (Paper Trading Platform)</p>
            <p>• <a href="https://riseloop.site" target="_blank" rel="noreferrer" className="text-brand-cyan underline">riseloop.site</a> (Habit Tracking Product)</p>
            <p>• <a href="https://sitepeak.in" target="_blank" rel="noreferrer" className="text-brand-cyan underline">sitepeak.in</a> (Web & AI Solutions)</p>
            <p>• <a href="https://greenlab.diamonds" target="_blank" rel="noreferrer" className="text-brand-cyan underline">greenlab.diamonds</a> (Luxury Product Experience)</p>
            <p>• <a href="https://kekizbykhushi.online" target="_blank" rel="noreferrer" className="text-brand-cyan underline">kekizbykhushi.online</a> (E-Commerce Web App)</p>
          </div>
        );
        break;

      case "experience":
        output = (
          <p className="text-gray-300 text-xs sm:text-sm">
            <strong className="text-white">Kitaracloud Techlabs</strong> (22 June 2026 – 5 August 2026) — Software Engineering Intern working across full-stack architectures, API development, and modern Git workflows.
          </p>
        );
        break;

      case "education":
        output = (
          <p className="text-gray-300 text-xs sm:text-sm">
            <strong className="text-white">Adani University, Ahmedabad</strong> — B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning), 4th Year, CGPA: <strong className="text-brand-cyan">7.30</strong>.
          </p>
        );
        break;

      case "contact":
        output = (
          <div className="text-xs sm:text-sm text-gray-300 space-y-1">
            <p>Email: <a href="mailto:anshpatoliya8@gmail.com" className="text-brand-cyan underline">anshpatoliya8@gmail.com</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/ansh-patoliya-755345359/" target="_blank" rel="noreferrer" className="text-brand-purple underline">linkedin.com/in/ansh-patoliya-755345359/</a></p>
            <p>GitHub: <a href="https://github.com/anshpatoliya27" target="_blank" rel="noreferrer" className="text-brand-emerald underline">github.com/anshpatoliya27</a></p>
          </div>
        );
        break;

      case "hire":
        output = (
          <p className="text-brand-emerald text-xs sm:text-sm leading-relaxed">
            Ready to bring strong hands-on AI engineering, full-stack execution, problem-solving under pressure, and product builder instincts to your team. Let&apos;s build something extraordinary.
          </p>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        output = (
          <p className="text-red-400 text-xs sm:text-sm">
            Command not recognized: &quot;{trimmed}&quot;. Type <span className="text-brand-cyan font-bold font-mono">help</span> for available system instructions.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput("");
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-emerald mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,157,0.1)]">
            <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
            INTERACTIVE SYSTEM CONSOLE
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk text-white tracking-tight">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-white">CLI</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-2 max-w-lg mx-auto font-mono">
            Query Ansh&apos;s project logs, hackathon notes, and live telemetry directly.
          </p>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-[#06060c]/90 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden font-mono text-xs md:text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#0d0d1a] border-b border-white/10 select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
              <span className="ml-2 text-gray-400 text-xs flex items-center gap-1.5 font-mono">
                <FiTerminal className="text-brand-cyan" size={14} /> ansh@ai-builder-node: ~
              </span>
            </div>
            <div className="text-gray-500 text-xs hidden sm:block">bash 5.2</div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 max-h-[400px] overflow-y-auto space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== "welcome" && (
                  <div className="flex items-center gap-2 text-brand-cyan">
                    <span className="text-brand-emerald">ansh@node:~$</span>
                    <span className="text-white font-semibold">{item.command}</span>
                  </div>
                )}
                <div>{item.output}</div>
              </div>
            ))}

            {/* Input Line */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-brand-emerald shrink-0">ansh@node:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help'..."
                className="w-full bg-transparent text-white outline-none placeholder-gray-600 font-mono caret-brand-cyan text-xs sm:text-sm"
                autoComplete="off"
                spellCheck="false"
              />
              <button type="submit" className="text-gray-500 hover:text-white transition-colors">
                <FiCornerDownLeft size={14} />
              </button>
            </form>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
