"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, FileText, Download, CheckCircle2, ShieldCheck, Sparkles, Send } from "lucide-react";
import confetti from "canvas-confetti";

interface CatalogueModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CatalogueModal({ isOpen, onClose }: CatalogueModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [phone, setPhone] = useState("");

  if (!isOpen) return null;

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setDownloaded(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-[#FDFBF7] rounded-3xl shadow-2xl border border-sand-200 p-6 sm:p-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-sand-200/80 hover:bg-sand-300 text-[#1A1816] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <div className="w-14 h-14 rounded-2xl bg-gold-500/15 text-gold-600 border border-gold-400/30 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-7 h-7" />
          </div>

          <span className="text-xs uppercase tracking-widest text-[#844F19] font-bold">
            2026 Edition
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816] mt-1">
            Sant Krupa Luxury Lookbook
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-[#5D5D5D] font-light leading-relaxed">
            Download our complete 36-page architectural swing lookbook with high-res photos, dimensional floor-plan drawings, and wholesale pricing.
          </p>
        </div>

        {downloaded ? (
          <div className="mt-6 py-6 text-center bg-sand-100 rounded-2xl p-5 border border-sand-200">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <h4 className="font-semibold text-base text-[#1A1816]">
              Catalogue Ready!
            </h4>
            <p className="mt-1 text-xs text-[#5D5D5D]">
              Our catalogue has been unlocked. We have also forwarded a copy directly to your WhatsApp.
            </p>
            <a
              href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20please%20send%20me%20your%20full%202026%20catalogue%20PDF"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1816] hover:bg-gold-600 text-white text-xs font-semibold transition-colors"
            >
              <Send className="w-3.5 h-3.5 text-gold-400" />
              <span>Receive High-Res PDF on WhatsApp</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleDownload} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                Enter your WhatsApp Number
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98250 XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-sand-300 bg-white text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#1A1816] hover:bg-gold-600 text-[#FDFBF7] font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-gold-400" />
              <span>Unlock & Download Catalogue (PDF)</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#6D6D6D] pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Instant download • Free ceiling installation guide included</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
