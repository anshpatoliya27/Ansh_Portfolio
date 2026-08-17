"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Philosophy", href: "#philosophy" },
  { name: "Projects", href: "#projects" },
  { name: "Venture Lab", href: "#entrepreneurship" },
  { name: "Hackathons", href: "#hackathons" },
  { name: "Stack", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = ["home", "about", "philosophy", "projects", "entrepreneurship", "hackathons", "skills", "contact"];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 flex justify-center pointer-events-none"
    >
      <nav
        className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 pointer-events-auto ${
          scrolled
            ? "glass-panel-glow shadow-[0_8px_32px_rgba(0,0,0,0.7)]"
            : "bg-white/[0.03] backdrop-blur-md border border-white/5"
        }`}
      >
        {/* Brand Logo */}
        <Link href="#home" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-cyan via-brand-purple to-pink-500 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all duration-300">
            <div className="w-full h-full bg-[#080811] rounded-[11px] flex items-center justify-center text-white font-space-grotesk font-black text-lg">
              A
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-space-grotesk font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-1">
              ANSH PATOLIYA
            </span>
            <span className="text-[10px] font-mono text-brand-cyan hidden sm:block">
              AI ENGINEER // BUILDER
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-white/[0.02] border border-white/[0.04]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-300 rounded-full ${
                  isActive
                    ? "text-white font-bold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-white/10 border border-white/15 rounded-full shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="https://github.com/anshpatoliya27"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-gray-300 hover:text-white transition-colors"
          >
            GitHub
          </a>

          <Link
            href="#contact"
            className="group px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full bg-white text-black hover:bg-brand-cyan transition-all duration-300 flex items-center gap-1 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(0,240,255,0.6)]"
          >
            <span>Let&apos;s Talk</span>
            <FiArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden absolute top-20 left-4 right-4 bg-[#080814]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl pointer-events-auto"
          >
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-mono tracking-wider uppercase transition-colors ${
                    activeSection === link.href.substring(1)
                      ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 font-bold"
                      : "text-gray-300 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <a
                  href="https://github.com/anshpatoliya27"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-gray-400 hover:text-white"
                >
                  GitHub @anshpatoliya27
                </a>
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-full bg-brand-cyan text-black text-xs font-mono font-bold"
                >
                  Contact Ansh
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
