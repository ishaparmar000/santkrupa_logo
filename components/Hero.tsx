"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Sparkles,
  ShieldCheck,
  Award,
  Hammer,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transform values
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center justify-center overflow-hidden bg-[#181614] text-[#FDFBF7]"
    >
      {/* Background Image Container with Parallax Effect */}
      <motion.div
        style={{ y: yBg, scale: scaleImage }}
        className="absolute inset-0 z-0 origin-center"
      >
        <Image
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury living room featuring Sant Krupa handcrafted hanging swing"
          fill
          priority
          className="object-cover object-center opacity-40 brightness-75 contrast-110"
        />
        {/* Subtle Radial Gradient Vignette for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#181614] via-[#181614]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#181614]/90 via-[#181614]/40 to-[#181614]/90" />
      </motion.div>

      {/* Decorative Warm Brass Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-gold-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-amber-600/10 blur-[120px] pointer-events-none" />

      {/* Foreground Content with Parallax Fade */}
      <motion.div
        style={{ y: yContent, opacity: opacityFade }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center"
      >
        {/* Floating Heritage Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold-400/30 text-gold-300 text-xs sm:text-sm font-medium tracking-wider uppercase mb-6 shadow-glow"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-spin" style={{ animationDuration: "12s" }} />
          <span>Master Architectural Metalcraft & Woodwork</span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          <span className="text-sand-200">Since 2011</span>
        </motion.div>

        {/* High-End Typography Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#FDFBF7] max-w-5xl leading-[1.12]"
        >
          Bring Comfort Home with{" "}
          <span className="text-gold-gradient block sm:inline">
            Premium Crafted Swings
          </span>
        </motion.h1>

        {/* Fluid Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="mt-6 text-base sm:text-lg md:text-xl text-sand-200 max-w-3xl font-light leading-relaxed tracking-wide"
        >
          Engineered by master fabricators with seamless TIG welds, kiln-dried Burma teakwood, and whisper-silent brass swivel bearings. Elevate your living rooms, balconies, and verandas with heirloom-quality jhulas built to last generations.
        </motion.p>

        {/* Primary and Secondary CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#collection"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-[#181614] font-bold text-sm sm:text-base tracking-wide shadow-xl hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <span>Explore Collection</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </a>

          <a
            href="#customizer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-sand-300/30 text-sand-100 font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 flex items-center justify-center gap-2 hover:border-gold-400/50"
          >
            <Hammer className="w-4 h-4 text-gold-400" />
            <span>Customise Your Swing</span>
          </a>
        </motion.div>

        {/* Trust Badges Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
          className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-4xl w-full text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">500 KG Tested</p>
              <p className="text-xs text-sand-300">Structural Safety Margin</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">10-Year Warranty</p>
              <p className="text-xs text-sand-300">On Welds & Frame Rigidity</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">0 dB Silent Glide</p>
              <p className="text-xs text-sand-300">Sealed Bearing Swivels</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">1,200+ Homes</p>
              <p className="text-xs text-sand-300">Delivered Across India</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Down Prompt */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] uppercase tracking-widest text-sand-300 font-medium">
          Scroll To Discover
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-gold-400" />
        </motion.div>
      </div>
    </section>
  );
}
