"use client";

import React from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  ArrowUp,
  MessageCircle,
} from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor"/>
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#141312] text-[#FDFBF7] pt-16 pb-12 border-t border-[#2A2725] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            {/* Col 1 & 2: Brand Story */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white/95 p-1 border border-gold-400/40 shadow-sm">
                  <Image
                    src="/logo.png"
                    alt="Sant Krupa Fabrication Logo"
                    fill
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <span className="font-serif tracking-widest text-lg font-bold text-white uppercase block leading-tight">
                    Sant Krupa
                  </span>
                  <span className="text-xs tracking-[0.2em] text-gold-400 uppercase font-semibold">
                    Fabrication & Metalcraft
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-sand-300 font-light leading-relaxed max-w-sm">
                Gujarat&apos;s premier manufacturer of custom-engineered indoor and outdoor swings. Blending traditional Indian jhula ergonomics with modern architectural fabrication and zero-compromise safety.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sand-300 hover:text-gold-400 hover:border-gold-400/40 transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sand-300 hover:text-gold-400 hover:border-gold-400/40 transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sand-300 hover:text-gold-400 hover:border-gold-400/40 transition-colors"
                  aria-label="Watch fabrication videos on YouTube"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-black transition-all"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 3: Our Swings */}
            <div>
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
                Our Swings
              </h4>
              <ul className="space-y-2.5 text-xs text-sand-300">
                <li>
                  <a href="#collection" className="hover:text-white transition-colors">
                    The Royal Mirage (Brass Ceiling)
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-white transition-colors">
                    The Zen Arc (Garden Standalone)
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-white transition-colors">
                    The Horizon (High-Rise Balcony)
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-white transition-colors">
                    The Imperial Daybed (3-Seater)
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-white transition-colors">
                    The Minimalist Orbit (Pod Swing)
                  </a>
                </li>
                {/* <li>
                  <a href="#customizer" className="text-gold-400 hover:underline">
                    Custom Dimension Fabrication →
                  </a>
                </li> */}
              </ul>
            </div>

            {/* Col 4: Strength & Safety */}
            <div>
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
                Strength &amp; Safety
              </h4>
              <ul className="space-y-2.5 text-xs text-sand-300">
                <li>
                  <a href="#blueprint" className="hover:text-white transition-colors">
                    500 KG FEA Stress Rating
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="hover:text-white transition-colors">
                    Silent Sealed Bearings
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="hover:text-white transition-colors">
                    7-Tank Anti-Rust Coating
                  </a>
                </li>
                <li>
                  <a href="#blueprint" className="hover:text-white transition-colors">
                    False Ceiling Anchor Plates
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="hover:text-white transition-colors">
                    Kiln-Dried Burma Teakwood
                  </a>
                </li>
                <li>
                  <a href="#spaces" className="hover:text-white transition-colors">
                    Client Installation Gallery
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: Workshop Details */}
            <div>
              <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
                Workshop & Visit
              </h4>
              <div className="space-y-2.5 text-xs text-sand-300">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                  <span>Shed 14, GIDC Estate, Odhav, Ahmedabad, Gujarat 382415</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>+91 98250 81234</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>santkrupafabrication@gmail.com</span>
                </p>
                <p className="pt-2 text-[11px] text-sand-400">
                  Mon - Sat: 9:00 AM - 8:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Back to Top */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand-400">
            <p>
              © {new Date().getFullYear()} Sant Krupa Fabrication. All rights reserved. Handcrafted with pride in Gujarat, India.
            </p>
            <div className="flex items-center gap-6">
              <a href="#inquire" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#inquire" className="hover:text-white transition-colors">
                Terms of Fabrication
              </a>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition-colors font-medium ml-2"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Instant WhatsApp Button */}
      <a
        href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20I%20am%20looking%20for%20a%20luxury%20home%20swing"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 group"
        aria-label="Direct WhatsApp Chat"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 text-xs font-bold tracking-wide">
          Chat with Fabricator
        </span>
      </a>
    </>
  );
}
