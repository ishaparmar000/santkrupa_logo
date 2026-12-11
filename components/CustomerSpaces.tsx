"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, MapPin, Sparkles, Quote, Heart } from "lucide-react";
import { TESTIMONIALS } from "../data/siteData";

export default function CustomerSpaces() {
  // Duplicate array for infinite seamless looping
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="spaces" className="py-24 bg-[#181614] text-[#FDFBF7] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gold-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-400/30 text-gold-300 text-xs font-semibold tracking-wider uppercase mb-3"
        >
          <Heart className="w-3.5 h-3.5 text-gold-400" />
          <span>Real Homes & Genuine Stories</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FDFBF7]"
        >
          Cherished in Over 1,200+ Homes Pan-India
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-sand-300 font-light max-w-2xl mx-auto"
        >
          From Mumbai sea-facing penthouses and Ahmedabad luxury bungalows to Bangalore IT villas and Pune terraces. Here is what homeowners say about their Sant Krupa swings.
        </motion.p>
      </div>

      {/* Infinite Horizontal Marquee Container */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex gap-6 w-max animate-marquee hover:[animation-play-state:paused] py-4">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="w-[340px] sm:w-[420px] rounded-3xl bg-[#242220]/90 border border-gold-500/20 p-7 backdrop-blur-md shadow-2xl flex flex-col justify-between shrink-0 hover:border-gold-400/50 hover:bg-[#2A2725] transition-all duration-300 group"
            >
              <div>
                {/* Header with Star Rating & Model Pill */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-gold-300 border border-white/10">
                    {item.swingModel}
                  </span>
                </div>

                {/* Quote Icon & Text */}
                <Quote className="w-8 h-8 text-gold-500/30 mb-2 group-hover:text-gold-500/60 transition-colors" />
                <p className="text-sm sm:text-base text-sand-100 font-light leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author & City Details */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-gold-400/40 shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">{item.name}</h4>
                  <p className="text-xs text-sand-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-gold-400" />
                    <span>{item.city}</span>
                    <span className="text-sand-400">• {item.residence}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Statistic Bar Below Marquee */}
      <div className="max-w-5xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-around gap-6 text-center text-xs text-sand-300">
        <div>
          <span className="text-gold-400 font-serif text-xl sm:text-2xl font-bold block">
            4.9 / 5.0
          </span>
          <span>Average Customer Rating</span>
        </div>
        <div className="hidden sm:block w-px h-8 bg-white/10" />
        <div>
          <span className="text-gold-400 font-serif text-xl sm:text-2xl font-bold block">
            100%
          </span>
          <span>Zero Squeak Guarantee</span>
        </div>
        <div className="hidden sm:block w-px h-8 bg-white/10" />
        <div>
          <span className="text-gold-400 font-serif text-xl sm:text-2xl font-bold block">
            Pan India
          </span>
          <span>Insured Transit & Packing</span>
        </div>
      </div>
    </section>
  );
}
