"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiTerminal, FiMaximize2, FiMinimize2, FiCornerDownLeft } from "react-icons/fi";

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
          <p className="text-brand-cyan font-bold">⚡ Ansh Patoliya // Autonomous AI & Full-Stack OS v2.6</p>
          <p className="text-gray-400">Type <span className="text-brand-emerald font-semibold font-mono">help</span> to view available system instructions or explore commands.</p>
        </div>
      ),
    },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandList, setCommandList] = useState<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return;

    setCommandList((prev) => [...prev, input]);
    setHistoryIndex(-1);

    let output: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-300 py-1">
            <div><span className="text-brand-cyan font-bold">about</span> - Background & engineering philosophy</div>
            <div><span className="text-brand-cyan font-bold">skills</span> - Full technical stack & proficiencies</div>
            <div><span className="text-brand-cyan font-bold">projects</span> - Production-ready AI & Full-Stack builds</div>
            <div><span className="text-brand-cyan font-bold">experience</span> - Timeline & hackathon achievements</div>
            <div><span className="text-brand-cyan font-bold">contact</span> - Direct transmission channels</div>
            <div><span className="text-brand-cyan font-bold">hire</span> - Why you should bring Ansh to your team</div>
            <div><span className="text-brand-cyan font-bold">clear</span> - Clear the terminal session</div>
            <div><span className="text-brand-cyan font-bold">whoami</span> - Visitor telemetry</div>
          </div>
        );
        break;

      case "about":
        output = (
          <p className="text-gray-300 leading-relaxed">
            I am <strong className="text-white">Ansh Patoliya</strong>, an AI Engineer and Full-Stack Architect. I specialize in training deep learning models (CNNs, LLMs, computer vision) and bridging them with high-performance Next.js and MERN architectures.
          </p>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1 text-sm text-gray-300">
            <p><span className="text-brand-cyan font-bold">AI / ML:</span> Python, PyTorch, TensorFlow, CNNs, OpenCV, LangChain, RAG Systems</p>
            <p><span className="text-brand-purple font-bold">Full Stack:</span> React, Next.js 16, TypeScript, Node.js, Express, Tailwind CSS</p>
            <p><span className="text-brand-emerald font-bold">Data & Cloud:</span> MongoDB, PostgreSQL, Docker, AWS, Git, REST APIs</p>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-sm text-gray-300">
            <p>1. <strong className="text-white">Fruit Freshness AI</strong> - CNN pipeline for real-time produce quality analysis.</p>
            <p>2. <strong className="text-white">Marketing Analytics Hub</strong> - Real-time MERN business intelligence platform.</p>
            <p>3. <strong className="text-white">BoxOffice Predictor</strong> - Machine learning regression on global cinematic data.</p>
            <p>4. <strong className="text-white">Jarvis Autonomous Agent</strong> - Multi-step LLM task execution system.</p>
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-1 text-sm text-gray-300">
            <p>• <strong className="text-brand-cyan">Global AI Hackathon 2025</strong> - Top 10% Finalist (Lead ML Engineer)</p>
            <p>• <strong className="text-brand-purple">Web3 & AI Summit 2025</strong> - Keynote Speaker on Decentralized Compute</p>
            <p>• <strong className="text-brand-emerald">HackTheFuture 2024</strong> - Full Stack Lead & Carbon Tracker</p>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="text-sm text-gray-300 space-y-1">
            <p>Email: <a href="mailto:anshpatoliya8@gmail.com" className="text-brand-cyan underline">anshpatoliya8@gmail.com</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/ansh-patoliya-755345359/" target="_blank" rel="noreferrer" className="text-brand-purple underline">linkedin.com/in/ansh-patoliya</a></p>
            <p>Instagram: <a href="https://instagram.com/ansh______27_" target="_blank" rel="noreferrer" className="text-pink-400 underline">@ansh______27_</a></p>
          </div>
        );
        break;

      case "hire":
        output = (
          <p className="text-brand-emerald">
            Available immediately for Full-Stack / AI Engineer roles, freelance innovations, and collaborative moonshots. Let's create something extraordinary together!
          </p>
        );
        break;

      case "whoami":
        output = <p className="text-brand-cyan">A forward-thinking innovator discovering Ansh's portfolio interface.</p>;
        break;

      case "sudo":
        output = <p className="text-yellow-400">⚡ Root permissions granted: Innovation protocol activated.</p>;
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        output = (
          <p className="text-red-400">
            Command not recognized: &quot;{trimmed}&quot;. Type <span className="text-brand-cyan font-bold font-mono">help</span> for available commands.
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-brand-emerald mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,157,0.1)]">
            <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
            Interactive Console
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-space-grotesk text-white tracking-tight">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-white">Terminal</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-lg mx-auto">
            Interact with the portfolio CLI directly. Run system queries to explore data.
          </p>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-[#06060c]/90 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden font-mono text-xs md:text-sm"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d18] border-b border-white/10 select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
              <span className="ml-2 text-gray-400 text-xs flex items-center gap-1.5 font-mono">
                <FiTerminal className="text-brand-cyan" size={14} /> ansh@portfolio-node: ~
              </span>
            </div>
            <div className="text-gray-500 text-xs hidden sm:block">bash 5.2</div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 max-h-[380px] overflow-y-auto space-y-4">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== "welcome" && (
                  <div className="flex items-center gap-2 text-brand-cyan">
                    <span className="text-brand-emerald">ansh@node:~$</span>
                    <span className="text-white font-semibold">{item.command}</span>
                  </div>
                )}
                <div className="pl-0">{item.output}</div>
              </div>
            ))}

            {/* Active Input Line */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-brand-emerald shrink-0">ansh@node:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type 'help'..."
                className="w-full bg-transparent text-white outline-none placeholder-gray-600 font-mono caret-brand-cyan"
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
