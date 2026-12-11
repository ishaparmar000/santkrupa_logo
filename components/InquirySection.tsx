"use client";

import React, { useState } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function InquirySection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    swingStyle: "Ceiling Hanging Jhula",
    mountType: "Concrete Ceiling Anchor",
    dimensions: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const faqs = [
    {
      q: "Can a ceiling swing be installed if I have a false ceiling (POP / Gypsum)?",
      a: "Yes, absolutely! Over 80% of our installations are in apartments with designer false ceilings. We provide extended structural heavy-gauge steel drop-down rods that anchor solidly into the parent RCC slab, passing through a neat aesthetic brass grommet in the false ceiling with zero vibrations.",
    },
    {
      q: "What is your weight capacity guarantee? Can 3 to 4 adults sit together?",
      a: "All Sant Krupa swings are engineered with structural FEA simulations for a minimum 500 KG dynamic swing load and a 4X safety factor. Our heavy-duty ceiling anchor plates and solid brass/SS chains easily accommodate 3 to 4 adults at once.",
    },
    {
      q: "Do you deliver and install outside Gujarat (e.g., Mumbai, Bangalore, Delhi)?",
      a: "Yes! We ship pan-India with full transit insurance in custom-built reinforced wooden crates. For major metros like Mumbai, Pune, Surat, Vadodara, and Ahmedabad, our certified technician team handles direct on-site installation. For other cities, we provide detailed video guides and video-call assistance for your local carpenter.",
    },
    {
      q: "Can you match the wood polish and metal finish to our existing interior furniture?",
      a: "Yes, 100%. If you share photos or laminate/wood polish codes from your interior designer or architect, we custom-tint the teakwood polish (Walnut, Honey Teak, Smoked Oak, Wenge) and color-match the metal powder coating.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please provide your name and phone number so our team can reach you.");
      return;
    }

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#D4AF37", "#1A1816", "#C59B27"],
    });

    setSubmitted(true);
  };

  const openDirectWhatsApp = () => {
    const text = `Hi Sant Krupa Fabrication, I would like to inquire about a custom swing:%0A%0A• Name: ${formData.name}%0A• City: ${formData.city}%0A• Model: ${formData.swingStyle}%0A• Mount Type: ${formData.mountType}%0A• Notes: ${formData.message || "Looking for catalogue and quote"}`;
    window.open(`https://wa.me/919825081234?text=${text}`, "_blank");
  };

  return (
    <section id="inquire" className="py-24 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-200 border border-gold-400/40 text-[#844F19] text-xs font-semibold tracking-wider uppercase mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-gold-600" />
            <span>Contact Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1816] tracking-tight">
            Contact Us &amp; Common Questions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5D5D5D] leading-relaxed font-light">
            Visit our Ahmedabad workshop, message us on WhatsApp, or check answers to common questions about fitting, weight capacity, and custom sizes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Quick-Inquiry Contact Form (7 Cols) */}
          {/* <div className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-3xl border border-sand-200/90 shadow-luxury">
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1816]">
                  Inquiry Received!
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#5D5D5D] max-w-md font-light leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our senior fabrication consultant will review your specifications and contact you at <strong>{formData.phone}</strong> shortly.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                  <button
                    onClick={openDirectWhatsApp}
                    className="w-full py-3.5 rounded-full bg-[#1A1816] text-[#FDFBF7] font-semibold text-xs sm:text-sm hover:bg-gold-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-gold-400" />
                    <span>Open in WhatsApp Now</span>
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full py-3.5 rounded-full border border-sand-300 text-xs sm:text-sm font-semibold text-[#4A3525] hover:bg-sand-100 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) 
            : 
            (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Shah"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98250 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      Your City / Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ahmedabad, Mumbai, Bangalore"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      Preferred Swing Style
                    </label>
                    <select
                      value={formData.swingStyle}
                      onChange={(e) => setFormData({ ...formData, swingStyle: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    >
                      <option value="Ceiling Hanging Jhula">Ceiling Hanging Jhula</option>
                      <option value="Standalone Arched Garden Swing">Standalone Arched Garden Swing</option>
                      <option value="Luxury Balcony Nook">Luxury Balcony Nook</option>
                      <option value="Heritage Daybed (3-Seater)">Heritage Daybed (3-Seater)</option>
                      <option value="Custom Architectural Design">Custom Architectural Design</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      Installation Requirement
                    </label>
                    <select
                      value={formData.mountType}
                      onChange={(e) => setFormData({ ...formData, mountType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    >
                      <option value="Concrete Ceiling Anchor">Direct Concrete RCC Ceiling</option>
                      <option value="False Ceiling with Extension Rods">False Ceiling (POP / Gypsum)</option>
                      <option value="Balcony Overhang / Pergola">Balcony Overhang / MS Pergola</option>
                      <option value="Standalone (No Drilling)">Standalone (No Drilling Required)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                      Estimated Dimensions (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 5 ft length x 2.5 ft depth"
                      value={formData.dimensions}
                      onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1A1816] uppercase tracking-wider mb-2">
                    Custom Requests / Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your room theme, fabric preferences, or ceiling height..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-sand-200 bg-[#FCFAF7] text-sm text-[#1A1816] focus:outline-none focus:border-gold-500 focus:bg-white transition-colors"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#1A1816] hover:bg-gold-600 text-[#FDFBF7] font-bold text-sm tracking-wide shadow-md hover:shadow-glow transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>Request Custom Fabrication Quote</span>
                    <Send className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <p className="text-center text-[11px] text-[#6D6D6D]">
                  🔒 Your contact information is never shared. We reply promptly within standard workshop hours.
                </p>
              </form>
            )
            }
          </div> */}

          {/* Left Column: Contact & Workshop Details (5 Cols) */}
          <div className="lg:col-span-5">
            {/* Workshop Address Card */}
            <div className="p-7 rounded-3xl bg-[#242220] text-white border border-gold-500/25 shadow-xl">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-bold block mb-2">
                Contact Details
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#FDFBF7]">
                Sant Krupa Fabrication
              </h3>

              <div className="mt-5 space-y-4 text-xs sm:text-sm text-sand-300 font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    Shed No. 14, GIDC Industrial Estate, Odhav Ring Road, Ahmedabad, Gujarat - 382415
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  <a
                    href="tel:+919825081234"
                    className="hover:text-white transition-colors font-medium text-white"
                  >
                    +91 98250 81234 / +91 94280 56789
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                  <a
                    href="mailto:santkrupafabrication@gmail.com"
                    className="hover:text-white transition-colors"
                  >
                    santkrupafabrication@gmail.com
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-medium text-white">Workshop Hours:</span>
                    <span>Monday to Saturday: 9:00 AM – 8:00 PM</span>
                    <span className="block text-[11px] text-sand-400">
                      (Sunday workshop visits by prior appointment)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-sand-300">Live Workshop Demos</span>
                <a
                  href="https://wa.me/919825081234?text=Hi%20Sant%20Krupa%2C%20I%20would%20like%20to%20schedule%20a%20workshop%20visit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-gold-500 hover:bg-gold-400 text-black text-xs font-bold transition-all"
                >
                  Schedule Visit
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: FAQs (7 Cols) */}
          <div className="lg:col-span-7">
            {/* Quick Accordion FAQs */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-sand-200/90 shadow-sm">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1816] mb-4">
                Common Questions
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, i) => {
                  const isOpen = faqOpen === i;
                  return (
                    <div
                      key={faq.q}
                      className="border-b border-sand-100 last:border-b-0 pb-3"
                    >
                      <button
                        onClick={() => setFaqOpen(isOpen ? null : i)}
                        className="w-full text-left flex items-center justify-between text-xs sm:text-sm font-semibold text-[#1A1816] hover:text-gold-600 transition-colors py-1"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold-600 shrink-0 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs text-[#5D5D5D] font-light leading-relaxed animate-fadeIn">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
