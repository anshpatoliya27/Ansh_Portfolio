"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import Link from "next/link";
import Button from "@/components/ui/Button";

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Ventures", href: "#ventures" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

const sections = [
  "home",
  "projects",
  "experience",
  "skills",
  "ventures",
  "education",
  "contact",
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 200;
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
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0F]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Name */}
        <Link
          href="#home"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded-lg p-1"
        >
          <div className="w-8 h-8 rounded-lg bg-[#18172A] border border-[#7C5CFF]/30 flex items-center justify-center text-white font-mono font-bold text-xs group-hover:border-[#7C5CFF] group-hover:shadow-[0_0_15px_rgba(124,92,255,0.4)] transition-all">
            AP
          </div>
          <span className="font-medium text-sm tracking-tight text-white group-hover:text-[#C4B5FD] transition-colors font-space-grotesk">
            Ansh Patoliya
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const targetId = link.href.substring(1);
            const isActive = activeSection === targetId;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1 px-1.5 text-xs font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] ${
                  isActive ? "text-white font-semibold" : "text-[#B0B0C4] hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE] rounded-full shadow-[0_0_10px_rgba(124,92,255,0.7)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="https://github.com/anshpatoliya27"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#B0B0C4] hover:text-white transition-colors font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded px-1.5 py-0.5"
          >
            GitHub
          </a>
          <Button
            href="/resume.pdf"
            target="_blank"
            variant="primary"
            size="sm"
            icon={<FiDownload size={13} />}
          >
            Resume
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#B0B0C4] hover:text-white transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="region"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F0E1A] border-b border-white/[0.08] px-6 py-5 shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-[#D4D4E5] hover:text-white py-1.5 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-white/[0.06] flex items-center justify-between">
                <a
                  href="https://github.com/anshpatoliya27"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#8E8EA8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] rounded p-1"
                >
                  GitHub @anshpatoliya27
                </a>
                <Button
                  href="/resume.pdf"
                  target="_blank"
                  variant="primary"
                  size="sm"
                  onClick={() => setMobileMenuOpen(false)}
                  icon={<FiDownload size={13} />}
                >
                  Resume
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
