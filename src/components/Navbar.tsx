"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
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
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/80"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-16 flex items-center justify-between">
        {/* Clean Editorial Wordmark (No icon box) */}
        <Link
          href="#home"
          className="text-sm font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors font-space-grotesk focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded-md px-1 py-0.5"
        >
          Ansh Patoliya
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
                className={`relative py-1 px-1 text-xs font-medium rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
                  isActive ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-pill"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-zinc-100"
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
            className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1.5 py-0.5"
          >
            GitHub
          </a>
          <Button
            href="/resume.pdf"
            target="_blank"
            variant="primary"
            size="sm"
            icon={<FiArrowUpRight size={13} />}
          >
            Resume
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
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
            className="md:hidden bg-[#0D0D10] border-b border-zinc-800 px-6 py-5"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-zinc-300 hover:text-white py-1.5 px-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-zinc-800/80 flex items-center justify-between">
                <a
                  href="https://github.com/anshpatoliya27"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-zinc-400 hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded p-1"
                >
                  GitHub @anshpatoliya27
                </a>
                <Button
                  href="/resume.pdf"
                  target="_blank"
                  variant="primary"
                  size="sm"
                  onClick={() => setMobileMenuOpen(false)}
                  icon={<FiArrowUpRight size={13} />}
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
