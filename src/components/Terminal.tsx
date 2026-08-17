"use client";

import { useState, useRef, useEffect } from "react";
import { FiCornerDownLeft } from "react-icons/fi";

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
        <div className="space-y-1 text-zinc-300">
          <p className="font-semibold text-white">Ansh Patoliya // AI Engineer & Software Builder CLI</p>
          <p className="text-zinc-400">Type <span className="text-white font-mono font-bold">help</span> to explore commands.</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300 py-1">
            <div><span className="text-white font-bold">about</span> - Background & engineering focus</div>
            <div><span className="text-white font-bold">projects</span> - Deployed AI & Full-Stack builds</div>
            <div><span className="text-white font-bold">resolvex</span> - Tark Shaastra hackathon details</div>
            <div><span className="text-white font-bold">skills</span> - Complete technical stack</div>
            <div><span className="text-white font-bold">hackathons</span> - Competitive sprint performance</div>
            <div><span className="text-white font-bold">journey</span> - Entrepreneurial experiments</div>
            <div><span className="text-white font-bold">live</span> - Production URLs</div>
            <div><span className="text-white font-bold">experience</span> - Kitaracloud Techlabs internship</div>
            <div><span className="text-white font-bold">education</span> - Adani University degree</div>
            <div><span className="text-white font-bold">contact</span> - Direct contact channels</div>
            <div><span className="text-white font-bold">clear</span> - Clear terminal session</div>
          </div>
        );
        break;

      case "about":
        output = (
          <p className="text-zinc-300 text-xs leading-relaxed">
            I am <strong className="text-white">Ansh Patoliya</strong>, a 4th-year B.Tech CSE (AI & ML) student at Adani University (CGPA 7.30). I build AI-powered applications, machine learning systems, and full-stack software.
          </p>
        );
        break;

      case "resolvex":
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p className="text-white font-bold">ResolveX — AI Complaint Classification & Recommendation</p>
            <p>• Tark Shaastra · Lakshya 2.0 Hackathon (LD Engineering College)</p>
            <p>• Role: Team Leader</p>
            <p>• Stack: React, Flask, PostgreSQL, Machine Learning, Groq API, Gemini AI</p>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-1.5 text-xs text-zinc-300">
            <p>1. <strong className="text-white">ResolveX</strong> - AI complaint classifier (Hackathon Lead)</p>
            <p>2. <strong className="text-white">Fruit Freshness AI</strong> - CNN vision classifier (~95% Val Accuracy)</p>
            <p>3. <strong className="text-white">PaperTradex</strong> - Live paper trading platform (papertradex.online)</p>
            <p>4. <strong className="text-white">Creatixo</strong> - Full-stack MERN rewards platform</p>
            <p>5. <strong className="text-white">Qrunch</strong> - AI restaurant QR menu SaaS prototype</p>
            <p>6. <strong className="text-white">RiseLoop</strong> - Habit tracking product (riseloop.site)</p>
            <p>7. <strong className="text-white">SitePeak</strong> - Web & AI solutions initiative (sitepeak.in)</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p><span className="text-white font-bold">AI/ML:</span> Python, TensorFlow, Keras, PyTorch, Scikit-learn, CNNs, Computer Vision</p>
            <p><span className="text-white font-bold">GenAI:</span> LLMs, Prompt Eng, RAG, Vector DBs, LangChain, LangGraph, Groq, Gemini</p>
            <p><span className="text-white font-bold">Full Stack:</span> React, Vite, Next.js, Node.js, Express, Flask, PostgreSQL, MongoDB</p>
          </div>
        );
        break;

      case "hackathons":
        output = (
          <p className="text-zinc-300 text-xs">
            <strong className="text-white">Tark Shaastra · Lakshya 2.0 Hackathon</strong> at LD Engineering College (18–19 April 2026). Team Leader for ResolveX.
          </p>
        );
        break;

      case "journey":
        output = (
          <p className="text-zinc-300 text-xs">
            Active experiments: SitePeak (client web/AI solutions), Qrunch (restaurant SaaS), RiseLoop (habit tracker), PaperTradex (fintech simulator).
          </p>
        );
        break;

      case "live":
        output = (
          <div className="space-y-1 text-xs text-zinc-300">
            <p>• papertradex.online (Paper Trading Platform)</p>
            <p>• riseloop.site (Habit Tracking Product)</p>
            <p>• sitepeak.in (Web & AI Solutions)</p>
            <p>• greenlab.diamonds (Luxury Product Experience)</p>
            <p>• kekizbykhushi.online (E-Commerce Web App)</p>
          </div>
        );
        break;

      case "experience":
        output = (
          <p className="text-zinc-300 text-xs">
            <strong className="text-white">Kitaracloud Techlabs</strong> (22 June 2026 – 5 August 2026) — Software Engineering Intern.
          </p>
        );
        break;

      case "education":
        output = (
          <p className="text-zinc-300 text-xs">
            <strong className="text-white">Adani University, Ahmedabad</strong> — B.Tech CSE (AI & ML), 4th Year, CGPA: 7.30.
          </p>
        );
        break;

      case "contact":
        output = (
          <div className="text-xs text-zinc-300 space-y-1">
            <p>Email: anshpatoliya8@gmail.com</p>
            <p>LinkedIn: linkedin.com/in/ansh-patoliya-755345359/</p>
            <p>GitHub: github.com/anshpatoliya27</p>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        output = (
          <p className="text-zinc-400 text-xs">
            Command not recognized: &quot;{trimmed}&quot;. Type <span className="text-white font-bold font-mono">help</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setInput("");
  };

  return (
    <section className="py-20 bg-black border-t border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
            Interactive Console
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Developer CLI
          </h2>
        </div>

        {/* Terminal Window */}
        <div
          className="rounded-2xl border border-white/[0.1] bg-zinc-950 overflow-hidden font-mono text-xs shadow-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/80 border-b border-white/[0.06] select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 inline-block"></span>
              <span className="ml-2 text-zinc-400 text-xs">ansh@portfolio: ~</span>
            </div>
            <div className="text-zinc-600 text-xs">bash</div>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[360px] overflow-y-auto space-y-3">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== "welcome" && (
                  <div className="flex items-center gap-2 text-zinc-400">
                    <span className="text-zinc-500">ansh:~$</span>
                    <span className="text-white font-medium">{item.command}</span>
                  </div>
                )}
                <div>{item.output}</div>
              </div>
            ))}

            {/* Input */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-zinc-500 shrink-0">ansh:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help'..."
                className="w-full bg-transparent text-white outline-none placeholder-zinc-700 font-mono text-xs caret-white"
                autoComplete="off"
                spellCheck="false"
              />
              <button type="submit" className="text-zinc-600 hover:text-white transition-colors">
                <FiCornerDownLeft size={13} />
              </button>
            </form>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
