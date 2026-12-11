"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  FileText,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Compass,
} from "lucide-react";

interface NavbarProps {
  onOpenCatalogue: () => void;
}

export default function Navbar({ onOpenCatalogue }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collection", href: "#collection" },
    { name: "Craftsmanship", href: "#craftsmanship" },
    { name: "The Blueprint", href: "#blueprint" },
    { name: "Customizer", href: "#customizer" },
    { name: "Customer Spaces", href: "#spaces" },
    { name: "Inquire", href: "#inquire" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#1A1816] text-[#E5C365] text-xs py-2 px-4 border-b border-[#2A2725] relative z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-center w-full md:w-auto">
            <span className="inline-block w-2 h-2 rounded-full bg-gold-400 animate-ping"></span>
            <p className="font-medium tracking-wide">
              Handcrafted Luxury Jhulas & Swings • 500 KG Certified • Pan-India White-Glove Installation
            </p>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs text-sand-300">
            <span className="flex items-center gap-1.5 hover:text-gold-300 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" /> 10-Year Structural Guarantee
            </span>
            <a
              href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20I%20am%20interested%20in%20custom%20home%20swings"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 font-semibold"
            >
              <Phone className="w-3 h-3" /> +91 98250 81234
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-header shadow-luxury py-2.5"
            : "bg-[#FDFBF7]/90 backdrop-blur-md py-4 border-b border-sand-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand Anchor */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-white/90 p-1 border border-gold-300/60 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Sant Krupa Fabrication Logo"
                fill
                className="object-contain p-0.5"
                priority
                onError={(e) => {
                  // Fallback if image path needs reload
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-widest text-base sm:text-lg font-bold text-[#1A1816] uppercase leading-tight group-hover:text-gold-600 transition-colors">
                Sant Krupa
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.22em] text-[#844F19] uppercase font-semibold">
                Fabrication • Luxury Jhulas
              </span>
            </div>
          </a>

          {/* Centered Navigation Links for Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#2A2725] hover:text-gold-600 transition-colors tracking-wide relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenCatalogue}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full border border-gold-500/60 text-[#4A3525] bg-sand-100 hover:bg-gold-50 transition-all duration-300 shadow-sm hover:shadow"
            >
              <FileText className="w-3.5 h-3.5 text-gold-600" />
              <span>View Catalogue</span>
            </button>

            <a
              href="#customizer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-[#1A1816] text-[#FDFBF7] hover:bg-gold-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-glow"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Custom Order</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#1A1816] hover:bg-sand-200 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-sand-200 bg-[#FDFBF7] px-5 pt-4 pb-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-base font-medium text-[#1A1816] py-2 border-b border-sand-100 hover:text-gold-600"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-sand-400" />
                </a>
              ))}
              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCatalogue();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gold-400 text-[#4A3525] bg-sand-100 font-medium text-sm"
                >
                  <FileText className="w-4 h-4 text-gold-600" />
                  <span>Download Digital Catalogue</span>
                </button>
                <a
                  href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20I%20am%20interested%20in%20custom%20home%20swings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1A1816] text-white font-medium text-sm"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
