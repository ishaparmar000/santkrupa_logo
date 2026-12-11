"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Layers,
  ArrowRight,
  Hammer,
} from "lucide-react";
import { STICKY_STEPS } from "../data/siteData";

export default function StickyScrollFeature() {
  return (
    <section
      id="craftsmanship"
      className="py-24 bg-[#F7F3EB] relative border-y border-sand-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: STICKY Content */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-200 border border-gold-400/40 text-[#844F19] text-xs font-semibold tracking-wider uppercase mb-4">
              <Hammer className="w-3.5 h-3.5 text-gold-600" />
              <span>Behind The Art of Fabrication</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1816] tracking-tight leading-[1.18]">
              Engineered for Generations, Crafted for Pure Bliss
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#5D5D5D] leading-relaxed font-light">
              Unlike mass-manufactured flatpack furniture, a swing carries human life in rhythmic motion. At Sant Krupa Fabrication, we treat every swing as a structural engineering masterpiece where metallurgy, acoustic silence, and luxury textiles converge.
            </p>

            {/* Quick Guarantees Box */}
            <div className="mt-8 p-6 rounded-2xl bg-white/90 border border-sand-300/80 shadow-sm space-y-3.5">
              <div className="flex items-center gap-3 text-sm text-[#2A2725] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero weld porosity with 100% Argon purge TIG shielding</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#2A2725] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Individually load-tested brass links before dispatch</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#2A2725] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Custom installation coordination with your interior architect</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#customizer"
                className="px-6 py-3.5 rounded-full bg-[#1A1816] text-[#FDFBF7] hover:bg-gold-600 text-sm font-semibold tracking-wide transition-all duration-300 shadow-md text-center flex items-center justify-center gap-2 group"
              >
                <span>Design Your Custom Swing</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20I%20would%20like%20to%20consult%20an%20engineer%20regarding%20swing%20installation"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-white border border-sand-300 hover:border-gold-400 text-[#4A3525] text-sm font-medium transition-all duration-300 text-center"
              >
                Talk to an Engineer
              </a>
            </div>
          </div>

          {/* Right Column: SCROLLING High-Detail Visual Cards */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {STICKY_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-3xl bg-white border border-sand-200/90 overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-500"
              >
                {/* Visual Image Showcase */}
                <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-sand-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Top Step Pill */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-[#1A1816]/90 backdrop-blur text-gold-300 border border-gold-400/40">
                      STEP {item.step}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur text-[#1A1816] shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                </div>

                {/* Narrative Details */}
                <div className="p-6 sm:p-8">
                  <span className="text-xs uppercase tracking-widest text-[#844F19] font-bold block mb-1">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#5D5D5D] leading-relaxed font-light">
                    {item.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-sand-100 flex items-center justify-between text-xs sm:text-sm text-[#4A3525] bg-sand-50/80 p-3.5 rounded-xl border border-sand-200/50">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-gold-600 shrink-0" />
                      <span className="font-medium">Spec: {item.spec}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
