"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        scrolled ? "bg-base-white/90 backdrop-blur-md border-b border-border py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <Link href="/" className="no-underline z-50">
          <span className="font-heading italic font-medium text-2xl tracking-tight text-primary transition-colors duration-500">
            Apex Academy
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <Link href="/courses" className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-text-main">
            Programs
          </Link>
          <Link href="/results" className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-text-main">
            Legacy
          </Link>
          <Link href="/about" className="link-line text-[11px] font-bold uppercase tracking-[0.2em] text-text-main">
            The Institute
          </Link>
          <Link 
            href="/contact" 
            className="border border-primary px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-base-white"
          >
            Admissions
          </Link>
        </div>

        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 z-50"
        >
          <span className={`block w-6 h-[1px] bg-primary transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-[1px] bg-primary transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[1px] bg-primary transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-base-white z-40 transition-transform duration-500 flex flex-col justify-center px-10 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col gap-8 text-center">
          <Link href="/courses" onClick={() => setMenuOpen(false)} className="font-heading italic text-4xl text-primary">Programs</Link>
          <Link href="/results" onClick={() => setMenuOpen(false)} className="font-heading italic text-4xl text-primary">Legacy</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)} className="font-heading italic text-4xl text-primary">The Institute</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="font-heading italic text-4xl text-accent mt-4">Admissions</Link>
        </div>
      </div>
    </header>
  );
}
