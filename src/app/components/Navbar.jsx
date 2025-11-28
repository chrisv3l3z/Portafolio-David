"use client";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const email = "cristianvelez0212@gmail.com";

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled ? "navbar-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/30 border border-white/50 flex items-center justify-center font-bold text-white text-lg shadow-lg">
            D
          </div>
          <div>
            <div className="text-lg font-bold text-white tracking-tight">
              DAVID
            </div>
            <div className="text-xs text-white/90 font-semibold tracking-wide">
              DEVELOPER & DESIGNER
            </div>
          </div>
        </div>

        <nav className="hidden md:flex gap-10 items-center">
          <a
            href="#hero"
            className="nav-link text-sm transition-all duration-300 hover:scale-105"
          >
            HOME
          </a>
          <a
            href="#projects"
            className="nav-link text-sm transition-all duration-300 hover:scale-105"
          >
            WORK
          </a>
          <a
            href="#about"
            className="nav-link text-sm transition-all duration-300 hover:scale-105"
          >
            ABOUT
          </a>
          <a
            href="#contact"
            className="nav-link text-sm transition-all duration-300 hover:scale-105"
          >
            CONTACT
          </a>

          <div className="flex items-center gap-4 pl-8 border-l border-white/40">
            <a
              href={`mailto:${email}`}
              className="nav-link flex items-center gap-2 text-sm font-bold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-all duration-300"
            >
              <Mail size={16} />
              EMAIL ME
            </a>
          </div>
        </nav>

        <button className="md:hidden p-3 text-white hover:text-white font-bold bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300">
          ☰
        </button>
      </div>
    </header>
  );
}
