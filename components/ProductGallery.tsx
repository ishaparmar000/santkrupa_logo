"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Maximize2,
  Check,
  ArrowRight,
  ShieldAlert,
  Compass,
  Tag,
} from "lucide-react";
import { PRODUCTS, SwingProduct } from "../data/siteData";
import ProductImageCarousel from "./ProductImageCarousel";

interface ProductGalleryProps {
  onSelectProduct: (product: SwingProduct) => void;
}

export default function ProductGallery({ onSelectProduct }: ProductGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Swings" },
   // { id: "ceiling", label: "Ceiling Hanging Jhulas" },
   { id: "indoor", label: "Indoor Jhulas" },
   { id: "outdoor", label: "Outdoor Jhulas" },
   // { id: "standalone", label: "Standalone Garden Swings" },
    // { id: "balcony", label: "Luxury Balcony Series" },
    // { id: "heritage", label: "Heritage Daybeds" },
  ];

  const filteredProducts =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section id="collection" className="py-24 bg-[#FDFBF7] relative">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-200/70 border border-gold-300/50 text-[#844F19] text-xs font-semibold tracking-wider uppercase mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Our Swing Collection</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1816] tracking-tight"
          >
            Handmade Swings for Every Home
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#5D5D5D] leading-relaxed font-light"
          >
            Every swing is custom-made for your room size, ceiling height, and home style. Click any swing to see full details.
          </motion.p>
        </div>

        {/* Filter Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeFilter === cat.id
                  ? "bg-[#1A1816] text-[#FDFBF7] shadow-md scale-105"
                  : "bg-white text-[#4F4F4F] border border-sand-200 hover:border-gold-400 hover:text-[#1A1816]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => {
            // Give the first or featured item a wider span in desktop view if desired
            const isWide = index === 0 && activeFilter === "all";

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group rounded-3xl bg-white border border-sand-200/80 overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col ${
                  isWide ? "md:col-span-2 lg:col-span-2" : "col-span-1"
                }`}
              >
                {/* Image Container with Elegant Hover-Zoom Effect */}
                <div
                  className={`relative overflow-hidden bg-sand-100 cursor-pointer ${
                    isWide ? "h-72 sm:h-96" : "h-72"
                  }`}
                  onClick={() => onSelectProduct(product)}
                >
                  <ProductImageCarousel
                    image={product.image}
                    images={product.images}
                    alt={product.name}
                    imageClassName="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108 group-hover:brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1A1816]/80 backdrop-blur-md text-gold-300 border border-gold-400/30">
                      {product.categoryLabel}
                    </span>
                    {product.bestseller && (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-gold-500 text-[#181614] shadow-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Most Loved
                      </span>
                    )}
                  </div>

                  {/* Hover Inspect Icon Button */}
                  <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="p-3 rounded-full bg-white/90 backdrop-blur text-[#1A1816] shadow-lg flex items-center gap-1.5 text-xs font-semibold">
                      <Maximize2 className="w-4 h-4 text-gold-600" />
                      <span>Inspect Specs</span>
                    </span>
                  </div>

                  {/* Load Capacity Pill Bottom Left */}
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-md text-[#1A1816] border border-white/40 shadow-sm flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      {product.loadCapacity}
                    </span>
                  </div>
                </div>

                {/* Card Content & Details */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1816] group-hover:text-gold-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#844F19] font-medium mt-1">
                          {product.tagline}
                        </p>
                      </div>
                      <div className="text-right">
                        {/* <span className="text-[11px] uppercase tracking-wider text-sand-400 font-semibold block">
                          Starting at
                        </span> */}
                        <span className="text-lg sm:text-xl font-bold text-[#1A1816] font-serif">
                          {product.price}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-[#5D5D5D] line-clamp-2 font-light leading-relaxed">
                      {product.description}
                    </p>

                    {/* Quick Specs Pills */}
                    <div className="mt-5 pt-4 border-t border-sand-100 grid grid-cols-2 gap-2 text-xs text-[#4F4F4F]">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-gold-600 font-bold">•</span>
                        <span className="truncate"><strong>Material:</strong> {product.material}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="text-gold-600 font-bold">•</span>
                        <span className="truncate"><strong>Finish:</strong> {product.finish}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA Buttons */}
                  <div className="mt-6 pt-4 border-t border-sand-100 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="text-xs sm:text-sm font-semibold text-[#1A1816] hover:text-gold-600 flex items-center gap-1 transition-colors group/btn"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1 text-gold-500" />
                    </button>

                    <a
                      href={`https://wa.me/919825081234?text=Hi%20Sant%20Krupa%20Fabrication%2C%20I%20am%20interested%20in%20the%20${encodeURIComponent(
                        product.name
                      )}%20(${product.price})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-sand-100 hover:bg-[#1A1816] hover:text-white text-xs font-semibold text-[#4A3525] border border-sand-200 transition-all duration-300"
                    >
                      Instant Quote
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Sizing Banner */}
        {/* <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#242220] via-[#1A1816] to-[#2F2D2A] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-gold-400/20 shadow-luxury"
        >
          <div className="max-w-2xl">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-300 border border-gold-500/30 uppercase tracking-wider">
              Custom Sizes Available
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-2 text-[#FDFBF7]">
              Need a custom size or special design?
            </h3>
            <p className="mt-2 text-sm text-sand-300 font-light">
              We make custom-size swings, extra-long chains for high ceilings, and bulk orders for homes and apartments.
            </p>
          </div>
          <a
            href="#inquire"
            className="whitespace-nowrap px-7 py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-[#181614] font-bold text-sm tracking-wide shadow-md hover:shadow-glow transition-all duration-300"
          >
            Ask for Custom Size
          </a>
        </motion.div> */}
      </div>
    </section>
  );
}
