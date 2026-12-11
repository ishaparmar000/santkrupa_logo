"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductGallery from "../components/ProductGallery";
import CraftsmanshipBlueprint from "../components/CraftsmanshipBlueprint";
import StickyScrollFeature from "../components/StickyScrollFeature";
import CustomizerPreview from "../components/CustomizerPreview";
import CustomerSpaces from "../components/CustomerSpaces";
import InquirySection from "../components/InquirySection";
import Footer from "../components/Footer";
import QuickViewModal from "../components/QuickViewModal";
import CatalogueModal from "../components/CatalogueModal";
import { SwingProduct } from "../data/siteData";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<SwingProduct | null>(null);
  const [isCatalogueOpen, setIsCatalogueOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1A1816] selection:bg-gold-500 selection:text-white">
      {/* Sticky Glassmorphism Header & Navigation */}
      <Navbar onOpenCatalogue={() => setIsCatalogueOpen(true)} />

      {/* Hero Section with High-End Typography & Parallax Scrolling Depth */}
      <Hero />

      {/* Product Gallery: Bento-Grid with Category Tabs & Hover-Zoom */}
      <ProductGallery onSelectProduct={(product) => setSelectedProduct(product)} />

      {/* Split-Screen Sticky Scroll Feature: Engineering & Close-up Specs */}
      <StickyScrollFeature />

      {/* The Craftsmanship Blueprint: Safety, 500kg Load Test & Stat Counters */}
      <CraftsmanshipBlueprint />

      {/* Interactive Swing Customizer / Configurator Preview */}
      <CustomizerPreview />

      {/* Customer Spaces: Smooth Infinitely Looping Horizontal Marquee */}
      <CustomerSpaces />

      {/* Quick-Inquiry Form & Direct Workshop Consultation */}
      <InquirySection />

      {/* Footer with Workshop Address & Social Links */}
      <Footer />

      {/* Interactive Modals */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CatalogueModal
        isOpen={isCatalogueOpen}
        onClose={() => setIsCatalogueOpen(false)}
      />
    </main>
  );
}
