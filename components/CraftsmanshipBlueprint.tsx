"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Scale,
  Sparkles,
  Layers,
  Wrench,
  CheckCircle2,
  Cpu,
  RotateCcw,
  Zap,
} from "lucide-react";
import { CRAFT_SPECS } from "../data/siteData";

export default function CraftsmanshipBlueprint() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const blueprintHotspots = [
    {
      title: "Silent Twin Japanese Bearings",
      category: "Suspension Pivot",
      desc: "Hermetically sealed chrome steel ball bearings packed with synthetic marine grease ensure zero squeaking, zero binding, and 100% fluid rotational swing.",
      icon: RotateCcw,
    },
    {
      title: "IS-2062 High-Tensile Structural Hollow Sections",
      category: "Chassis & Core",
      desc: "Laser-cut 2.5mm heavy-gauge steel framework with internal diagonal reinforcement trusses tested to 500kg dynamic stress limits.",
      icon: Scale,
    },
    {
      title: "M12 Hilti Expansion Anchor Mounting Assembly",
      category: "Ceiling Anchoring",
      desc: "Engineered 8mm steel distribution plate with rubber isolation bushings to absorb cyclic oscillation forces and protect false ceilings.",
      icon: ShieldCheck,
    },
    {
      title: "7-Tank Thermoset Powder Polymerization",
      category: "Surface Shield",
      desc: "Multi-stage zinc phosphate immersion followed by electrostatic robotic powder deposition and 200°C furnace baking for ultimate rust immunity.",
      icon: Layers,
    },
  ];

  return (
    <section id="blueprint" className="py-24 bg-[#1A1816] text-[#FDFBF7] relative overflow-hidden">
      {/* Decorative Blueprint Background Grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(212, 175, 55, 0.25) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3"
          >
            <Cpu className="w-3.5 h-3.5 text-gold-400" />
            <span>Structural Engineering & Safety Standards</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FDFBF7]"
          >
            The Sant Krupa Craftsmanship Blueprint
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-sand-300 font-light leading-relaxed"
          >
            Where artisanal metallurgy meets modern mechanical safety. Every Sant Krupa jhula undergoes stringent FEA structural simulation and dynamic pull tests before arriving at your doorstep.
          </motion.p>
        </div>

        {/* Scroll-Triggered Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
          {CRAFT_SPECS.map((spec, index) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-6 sm:p-7 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-gold-400/40 transition-colors group"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-3xl sm:text-5xl font-bold text-gold-light group-hover:scale-105 transition-transform inline-block">
                  {spec.number}
                </span>
                <span className="text-base sm:text-xl font-semibold text-gold-400">
                  {spec.unit}
                </span>
              </div>
              <h3 className="mt-3 font-semibold text-base sm:text-lg text-white">
                {spec.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-sand-300 font-light leading-relaxed">
                {spec.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Blueprint Inspection Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#242220] to-[#141312] border border-gold-500/25 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Blueprint Graphic / Visual */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/10 bg-[#121110]">
              <Image
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
                alt="Precision engineering blueprint of Sant Krupa swing fabrication"
                fill
                className="object-cover object-center opacity-70 contrast-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent" />

              {/* Blueprint Grid Lines Overlay */}
              <div className="absolute inset-0 border border-gold-500/30 m-4 rounded-xl pointer-events-none flex flex-col justify-between p-4">
                <div className="flex items-center justify-between text-[10px] tracking-widest text-gold-400 uppercase font-mono">
                  <span>DWG NO: SKF-2026-JH</span>
                  <span>SAFETY FACTOR: 4.2X</span>
                </div>
                <div className="flex items-center justify-between text-[10px] tracking-widest text-sand-400 uppercase font-mono">
                  <span>MATERIAL: IS-2062 / SS304</span>
                  <span>TOLERANCE: ±0.5MM</span>
                </div>
              </div>

              {/* Hotspot Indicators */}
              <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-gold-500 border-2 border-white text-[9px] font-bold text-black items-center justify-center">
                    01
                  </span>
                </span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-gold-500 border-2 border-white text-[9px] font-bold text-black items-center justify-center">
                    02
                  </span>
                </span>
              </div>
            </div>

            {/* Right Interactive Specifications Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                Click To Inspect Critical Modules:
              </span>

              {blueprintHotspots.map((item, index) => {
                const IconComponent = item.icon;
                const isSelected = activeTab === index;

                return (
                  <button
                    key={item.title}
                    onClick={() => setActiveTab(index)}
                    className={`text-left p-4 rounded-xl border transition-all duration-300 flex items-start gap-3.5 ${
                      isSelected
                        ? "bg-gold-500/15 border-gold-400/80 shadow-glow"
                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isSelected
                          ? "bg-gold-500 text-black"
                          : "bg-white/10 text-gold-400"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono uppercase text-gold-400 font-semibold">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base text-white mt-0.5">
                        {item.title}
                      </h4>
                      {isSelected && (
                        <p className="mt-2 text-xs text-sand-200 leading-relaxed font-light animate-fadeIn">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
