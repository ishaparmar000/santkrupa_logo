"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  Check,
  Send,
  Layers,
  Palette,
  ShieldCheck,
  Compass,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function CustomizerPreview() {
  const [model, setModel] = useState("ceiling");
  const [finish, setFinish] = useState("brass");
  const [seat, setSeat] = useState("teak");
  const [fabric, setFabric] = useState("cream");
  const [chain, setChain] = useState("elephant");
  const [isCopied, setIsCopied] = useState(false);

  const modelOptions = [
    {
      id: "ceiling",
      name: "Ceiling Hanging Jhula",
      priceOffset: 45000,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      description: "For indoor living rooms & double-height lobbies with concrete ceiling anchors.",
    },
    {
      id: "standalone",
      name: "Standalone Arched Frame",
      priceOffset: 52000,
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80",
      description: "No drilling required. Heavy-duty self-standing frame for gardens & patios.",
    },
    {
      id: "balcony",
      name: "Balcony Compact Series",
      priceOffset: 36000,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      description: "Slimline footprint with wind-stabilized swing radius for high-rise apartments.",
    },
    {
      id: "heritage",
      name: "Heritage Daybed Jhula",
      priceOffset: 68000,
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      description: "Deep 3.5ft lounging daybed with Chesterfield tufting & brass balusters.",
    },
  ];

  const finishOptions = [
    { id: "brass", name: "Antique Brushed Brass", color: "#D4AF37", price: 3500 },
    { id: "charcoal", name: "Matte Raven Charcoal", color: "#242220", price: 0 },
    { id: "bronze", name: "Champagne Bronze", color: "#8E6E53", price: 2000 },
    { id: "chrome", name: "Polished SS-304 Mirror", color: "#D1D5DB", price: 2500 },
  ];

  const seatOptions = [
    { id: "teak", name: "Solid Burma Teakwood", price: 4000 },
    { id: "sheesham", name: "Kiln-Dried Sheesham", price: 2000 },
    { id: "steel", name: "Minimalist Perforated Steel", price: 0 },
    { id: "cane", name: "Natural Handwoven Cane Inlay", price: 3000 },
  ];

  const fabricOptions = [
    { id: "cream", name: "Warm Cream Linen (Spill-Proof)", color: "#F5F2EB" },
    { id: "navy", name: "Royal Navy Blue Velvet", color: "#1B2A4A" },
    { id: "emerald", name: "Imperial Emerald Velvet", color: "#1A4332" },
    { id: "terracotta", name: "Earthy Terracotta Tan", color: "#A75D43" },
  ];

  const chainOptions = [
    { id: "elephant", name: "Cast Brass Elephant & Peacock Motifs", price: 4500 },
    { id: "minimal", name: "Sleek Heavy Oval Links with Bearings", price: 2000 },
    { id: "cable", name: "Braided SS-316 Aero Cable (Minimalist)", price: 1500 },
  ];

  const currentModel = modelOptions.find((m) => m.id === model) || modelOptions[0];
  const currentFinish = finishOptions.find((f) => f.id === finish) || finishOptions[0];
  const currentSeat = seatOptions.find((s) => s.id === seat) || seatOptions[0];
  const currentFabric = fabricOptions.find((f) => f.id === fabric) || fabricOptions[0];
  const currentChain = chainOptions.find((c) => c.id === chain) || chainOptions[0];

  const estimatedTotal =
    currentModel.priceOffset +
    currentFinish.price +
    currentSeat.price +
    currentChain.price;

  const handleSendWhatsApp = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#1A1816", "#C59B27", "#FDFBF7"],
    });

    const text = `Hi Sant Krupa Fabrication, I would like to get a fabrication quote for my custom swing configuration:%0A%0A• Model: ${currentModel.name}%0A• Finish: ${currentFinish.name}%0A• Base Seat: ${currentSeat.name}%0A• Cushion Fabric: ${currentFabric.name}%0A• Chain Type: ${currentChain.name}%0A• Estimated Quote: ₹${estimatedTotal.toLocaleString()}%0A%0APlease let me know delivery timeline & ceiling anchor details.`;
    window.open(`https://wa.me/919825081234?text=${text}`, "_blank");
  };

  // return (
  //   <section id="customizer" className="py-24 bg-[#FDFBF7] relative">
  //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  //       {/* Header */}
  //       <div className="text-center max-w-3xl mx-auto mb-14">
  //         <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-200 border border-gold-400/40 text-[#844F19] text-xs font-semibold tracking-wider uppercase mb-3">
  //           <Palette className="w-3.5 h-3.5 text-gold-600" />
  //           <span>Interactive Swing Configurator</span>
  //         </div>
  //         <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1816] tracking-tight">
  //           Tailor-Made to Your Architectural Palette
  //         </h2>
  //         <p className="mt-4 text-base sm:text-lg text-[#5D5D5D] leading-relaxed font-light">
  //           Select your swing frame, finish, base wood, and luxury upholstery to see real-time pricing and send instant specifications to our fabrication floor.
  //         </p>
  //       </div>

  //       {/* Configurator Grid */}
  //       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
  //         {/* Left Customization Controls (7 Cols) */}
  //         <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-3xl border border-sand-200/80 shadow-luxury">
  //           {/* Step 1: Swing Model */}
  //           <div>
  //             <div className="flex items-center justify-between mb-3">
  //               <span className="text-xs font-bold uppercase tracking-wider text-[#844F19]">
  //                 Step 1: Choose Structure Model
  //               </span>
  //               <span className="text-xs text-[#5D5D5D]">Select 1</span>
  //             </div>
  //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
  //               {modelOptions.map((opt) => (
  //                 <button
  //                   key={opt.id}
  //                   onClick={() => setModel(opt.id)}
  //                   className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
  //                     model === opt.id
  //                       ? "bg-sand-100/90 border-gold-500 shadow-sm ring-1 ring-gold-400"
  //                       : "bg-white border-sand-200 hover:border-sand-300"
  //                   }`}
  //                 >
  //                   <div className="flex items-center justify-between">
  //                     <span className="font-semibold text-sm text-[#1A1816]">
  //                       {opt.name}
  //                     </span>
  //                     {model === opt.id && (
  //                       <Check className="w-4 h-4 text-gold-600" />
  //                     )}
  //                   </div>
  //                   <p className="mt-1 text-xs text-[#6D6D6D] line-clamp-2">
  //                     {opt.description}
  //                   </p>
  //                 </button>
  //               ))}
  //             </div>
  //           </div>

  //           {/* Step 2: Metal Finish */}
  //           <div>
  //             <div className="flex items-center justify-between mb-3">
  //               <span className="text-xs font-bold uppercase tracking-wider text-[#844F19]">
  //                 Step 2: Metal Framework Finish
  //               </span>
  //               <span className="text-xs text-[#5D5D5D]">Powder coated & lacquered</span>
  //             </div>
  //             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
  //               {finishOptions.map((opt) => (
  //                 <button
  //                   key={opt.id}
  //                   onClick={() => setFinish(opt.id)}
  //                   className={`p-3 rounded-2xl border text-center transition-all ${
  //                     finish === opt.id
  //                       ? "bg-sand-100 border-gold-500 ring-1 ring-gold-400"
  //                       : "bg-white border-sand-200 hover:border-sand-300"
  //                   }`}
  //                 >
  //                   <div
  //                     className="w-8 h-8 rounded-full mx-auto mb-2 border border-black/10 shadow-inner"
  //                     style={{ backgroundColor: opt.color }}
  //                   />
  //                   <span className="block text-xs font-semibold text-[#1A1816]">
  //                     {opt.name}
  //                   </span>
  //                   <span className="text-[10px] text-[#6D6D6D]">
  //                     {opt.price === 0 ? "Included" : `+₹${opt.price}`}
  //                   </span>
  //                 </button>
  //               ))}
  //             </div>
  //           </div>

  //           {/* Step 3: Base Plank Material */}
  //           <div>
  //             <div className="flex items-center justify-between mb-3">
  //               <span className="text-xs font-bold uppercase tracking-wider text-[#844F19]">
  //                 Step 3: Seating Base Material
  //               </span>
  //               <span className="text-xs text-[#5D5D5D]">Solid seasoned core</span>
  //             </div>
  //             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
  //               {seatOptions.map((opt) => (
  //                 <button
  //                   key={opt.id}
  //                   onClick={() => setSeat(opt.id)}
  //                   className={`p-3 rounded-2xl border text-center transition-all ${
  //                     seat === opt.id
  //                       ? "bg-sand-100 border-gold-500 ring-1 ring-gold-400"
  //                       : "bg-white border-sand-200 hover:border-sand-300"
  //                   }`}
  //                 >
  //                   <span className="block text-xs font-semibold text-[#1A1816]">
  //                     {opt.name}
  //                   </span>
  //                   <span className="text-[10px] text-[#6D6D6D] mt-1 block">
  //                     {opt.price === 0 ? "Standard" : `+₹${opt.price}`}
  //                   </span>
  //                 </button>
  //               ))}
  //             </div>
  //           </div>

  //           {/* Step 4: Cushion Fabric & Color */}
  //           <div>
  //             <div className="flex items-center justify-between mb-3">
  //               <span className="text-xs font-bold uppercase tracking-wider text-[#844F19]">
  //                 Step 4: Cushion Color & Fabric
  //               </span>
  //               <span className="text-xs text-[#5D5D5D]">Hydrophobic & stain-resistant</span>
  //             </div>
  //             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
  //               {fabricOptions.map((opt) => (
  //                 <button
  //                   key={opt.id}
  //                   onClick={() => setFabric(opt.id)}
  //                   className={`p-3 rounded-2xl border text-center transition-all ${
  //                     fabric === opt.id
  //                       ? "bg-sand-100 border-gold-500 ring-1 ring-gold-400"
  //                       : "bg-white border-sand-200 hover:border-sand-300"
  //                   }`}
  //                 >
  //                   <div
  //                     className="w-7 h-7 rounded-full mx-auto mb-2 border border-black/15 shadow-sm"
  //                     style={{ backgroundColor: opt.color }}
  //                   />
  //                   <span className="block text-xs font-semibold text-[#1A1816]">
  //                     {opt.name}
  //                   </span>
  //                 </button>
  //               ))}
  //             </div>
  //           </div>

  //           {/* Step 5: Chain Ornamentation */}
  //           <div>
  //             <div className="flex items-center justify-between mb-3">
  //               <span className="text-xs font-bold uppercase tracking-wider text-[#844F19]">
  //                 Step 5: Suspension Chain Type
  //               </span>
  //               <span className="text-xs text-[#5D5D5D]">Load rated with bearings</span>
  //             </div>
  //             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
  //               {chainOptions.map((opt) => (
  //                 <button
  //                   key={opt.id}
  //                   onClick={() => setChain(opt.id)}
  //                   className={`p-3 rounded-2xl border text-left transition-all ${
  //                     chain === opt.id
  //                       ? "bg-sand-100 border-gold-500 ring-1 ring-gold-400"
  //                       : "bg-white border-sand-200 hover:border-sand-300"
  //                   }`}
  //                 >
  //                   <span className="block text-xs font-semibold text-[#1A1816]">
  //                     {opt.name}
  //                   </span>
  //                   <span className="text-[10px] text-gold-700 font-medium mt-1 block">
  //                     +₹{opt.price}
  //                   </span>
  //                 </button>
  //               ))}
  //             </div>
  //           </div>
  //         </div>

  //         {/* Right Live Summary & Action Box (5 Cols) */}
  //         <div className="lg:col-span-5 sticky top-28 space-y-6">
  //           <div className="rounded-3xl bg-[#1A1816] text-[#FDFBF7] p-6 sm:p-8 border border-gold-500/30 shadow-2xl overflow-hidden relative">
  //             {/* Subtle Ambient Light */}
  //             <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

  //             {/* Dynamic Preview Image */}
  //             <div className="relative h-56 rounded-2xl overflow-hidden mb-6 border border-white/10 bg-black/40">
  //               <Image
  //                 src={currentModel.image}
  //                 alt={currentModel.name}
  //                 fill
  //                 className="object-cover object-center"
  //               />
  //               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
  //               <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
  //                 <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur border border-white/20 text-white">
  //                   {currentModel.name}
  //                 </span>
  //                 <span className="text-xs text-gold-400 font-mono font-semibold">
  //                   Live Specification
  //                 </span>
  //               </div>
  //             </div>

  //             {/* Specifications List */}
  //             <div className="space-y-3 text-xs border-b border-white/10 pb-5">
  //               <div className="flex items-center justify-between text-sand-300">
  //                 <span>Selected Model:</span>
  //                 <span className="font-semibold text-white">{currentModel.name}</span>
  //               </div>
  //               <div className="flex items-center justify-between text-sand-300">
  //                 <span>Metal Finish:</span>
  //                 <span className="font-semibold text-gold-300">{currentFinish.name}</span>
  //               </div>
  //               <div className="flex items-center justify-between text-sand-300">
  //                 <span>Base Wood:</span>
  //                 <span className="font-semibold text-white">{currentSeat.name}</span>
  //               </div>
  //               <div className="flex items-center justify-between text-sand-300">
  //                 <span>Cushion Upholstery:</span>
  //                 <span className="font-semibold text-white">{currentFabric.name}</span>
  //               </div>
  //               <div className="flex items-center justify-between text-sand-300">
  //                 <span>Suspension Chain:</span>
  //                 <span className="font-semibold text-white">{currentChain.name}</span>
  //               </div>
  //             </div>

  //             {/* Estimated Pricing */}
  //             <div className="pt-5 flex items-baseline justify-between">
  //               <div>
  //                 <span className="text-[11px] uppercase tracking-wider text-sand-400 block font-semibold">
  //                   Estimated Workshop Price
  //                 </span>
  //                 <span className="text-3xl font-bold font-serif text-gold-gradient">
  //                   ₹{estimatedTotal.toLocaleString()}
  //                 </span>
  //                 <span className="text-[11px] text-sand-400 block mt-0.5">
  //                   *Excludes GST & freight, includes ceiling anchor kit
  //                 </span>
  //               </div>
  //             </div>

  //             {/* WhatsApp Call to Action */}
  //             <div className="mt-6 flex flex-col gap-3">
  //               <button
  //                 onClick={handleSendWhatsApp}
  //                 className="w-full py-4 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-[#181614] font-bold text-sm tracking-wide shadow-lg hover:shadow-glow hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
  //               >
  //                 <Send className="w-4 h-4" />
  //                 <span>Send Specification to WhatsApp</span>
  //               </button>
  //               <a
  //                 href="#inquire"
  //                 className="w-full py-3 rounded-full bg-white/10 hover:bg-white/15 text-sand-200 text-xs font-semibold text-center transition-colors"
  //               >
  //                 Or Request Custom Sizing Site Visit
  //               </a>
  //             </div>

  //             {/* Trust Tagline */}
  //             <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-center gap-2 text-[11px] text-sand-300">
  //               <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
  //               <span>100% Custom Made in Gujarat • Direct Factory Pricing</span>
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );
}
