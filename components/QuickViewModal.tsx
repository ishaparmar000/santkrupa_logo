"use client";

import React from "react";
import { X, Check, ShieldCheck, Phone, Send, Sparkles, Scale, Maximize2 } from "lucide-react";
import { SwingProduct } from "../data/siteData";
import ProductImageCarousel from "./ProductImageCarousel";

interface QuickViewModalProps {
  product: SwingProduct | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  if (!product) return null;

  const handleWhatsApp = () => {
    const text = `Hi Sant Krupa Fabrication, I would like to inquire about specifications and pricing for "${product.name}" (${product.price}).`;
    window.open(`https://wa.me/919825081234?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-sand-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 hover:bg-sand-100 text-[#1A1816] shadow-md transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image Column */}
          <div className="relative h-[320px] md:h-full md:min-h-[420px] bg-sand-100">
            <ProductImageCarousel
              image={product.image}
              images={product.images}
              alt={product.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden pointer-events-none" />
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#1A1816]/90 backdrop-blur text-gold-300 border border-gold-400/30">
                {product.categoryLabel}
              </span>
            </div>
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs uppercase tracking-widest text-gold-600 font-bold">
                  Fabrication Blueprint
                </span>
                <span className="text-2xl font-bold font-serif text-[#1A1816]">
                  {product.price}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816] mt-1">
                {product.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#844F19] font-medium mt-0.5">
                {product.tagline}
              </p>

              <p className="mt-4 text-xs sm:text-sm text-[#5D5D5D] leading-relaxed font-light">
                {product.description}
              </p>

              {/* Engineering Specs Grid */}
              <div className="mt-5 p-4 rounded-2xl bg-sand-50 border border-sand-200/80 space-y-2.5 text-xs text-[#2A2725]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6D6D6D]">Load Capacity:</span>
                  <span className="font-semibold text-emerald-700 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {product.loadCapacity}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6D6D6D]">Dimensions:</span>
                  <span className="font-semibold">{product.dimensions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6D6D6D]">Frame Material:</span>
                  <span className="font-semibold">{product.material}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6D6D6D]">Surface Finish:</span>
                  <span className="font-semibold">{product.finish}</span>
                </div>
              </div>

              {/* Highlights Checklist */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1816] mb-2.5">
                  Structural Highlights:
                </h4>
                <div className="space-y-2">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-[#4F4F4F]">
                      <Check className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 pt-5 border-t border-sand-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 rounded-full bg-[#1A1816] hover:bg-gold-600 text-[#FDFBF7] font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-4 h-4 text-gold-400" />
                <span>Inquiry via WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-sand-300 hover:bg-sand-100 text-xs sm:text-sm font-medium text-[#4A3525] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
