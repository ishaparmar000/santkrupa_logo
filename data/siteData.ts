export interface SwingProduct {
  id: string;
  name: string;
  tagline: string;
  category: "indoor" | "outdoor";
  categoryLabel: string;
  price?: string;
  image: string;
  images?: string[];
  loadCapacity: string;
  dimensions: string;
  material: string;
  finish: string;
  bestseller?: boolean;
  featured?: boolean;
  description: string;
  features: string[];
}

export const PRODUCTS: SwingProduct[] = [
  {
    id: "royal-mirage",
    name: "The Royal Mirage",
    tagline: "Handcrafted Ceiling Jhula with Antique Brass Chains",
    category: "indoor",
    categoryLabel: "Ceiling Hanging",
    //price: "₹48,500",
    image: "/images/jhula_13.png",
    loadCapacity: "450 KG Tested",
    dimensions: "5.5 ft x 2.5 ft x 2 ft",
    material: "Solid Burma Teakwood & Forged Brass",
    finish: "Hand-rubbed Walnut & Brushed Brass",
    bestseller: true,
    featured: true,
    description: "Our signature flagship living room swing. Built with aged Burma teakwood plank, reinforced with hidden under-carriage steel beams, and suspended via traditional solid brass forged chains featuring silent ball bearings.",
    features: [
      "Noiseless Japanese ball-bearing swivels",
      "Hand-carved solid teak backrest with 105° ergonomic recline",
      "Solid cast brass chain links with elephant & peacock motifs",
      "4-inch high-resilience 40D memory foam cushion",
    ],
  },
  {
    id: "zen-arc",
    name: "The Zen Arc",
    tagline: "Heavy-Duty Self-Standing Arched Garden & Terrace Swing",
    category: "outdoor",
    categoryLabel: "Standalone Swings",
    //price: "₹54,000",
    image: "/images/jhula_3.png",
    images: [
      "/images/jhula_3.png",
      "/images/jhula_3.1.png",
      "/images/jhula_3.2.png",
      "/images/jhula_3.3.png",
    ],
    loadCapacity: "500 KG Tested",
    dimensions: "7 ft (H) x 6.5 ft (W) x 4.5 ft (D)",
    material: "Heavy-Gauge Galvanized Seamless Steel",
    finish: "7-Tank Matte Charcoal Powder Coat",
    bestseller: false,
    featured: true,
    description: "Designed for luxury lawns, verandas, and penthouses where ceiling suspension is not possible. Features a sculptural monolithic steel arch engineered for zero lateral wobble even under full dynamic swing loads.",
    features: [
      "Zero-drilling standalone architectural frame",
      "100% weatherproof zinc-phosphated exterior coat",
      "High-tensile Grade 8.8 structural pivot pins",
      "Removable UV-shield water-repellent canopy option",
    ],
  },
  {
    id: "horizon-nook",
    name: "The Horizon Balcony Nook",
    tagline: "Ultra-Slim Profile Jhula for High-Rise Balconies",
    category: "outdoor",
    categoryLabel: "Balcony Series",
    //price: "₹36,000",
    image: "/images/jhula_11.png",
    images: [
      "/images/jhula_11.png",
      "/images/jhula_11.1.png",
    ],
    loadCapacity: "380 KG Tested",
    dimensions: "4.5 ft x 2.2 ft x 2 ft",
    material: "Aero-Grade Mild Steel & Natural Rattan Accents",
    finish: "Satin Champagne Bronze & Teak Stain",
    bestseller: true,
    featured: true,
    description: "Engineered specifically for modern apartment balconies. Compact turn radius and wind-stable suspension prevents swinging into balcony railings, while offering plush seating for sunset coffee.",
    features: [
      "Wind-stabilized dampening chain geometry",
      "Marine-grade Olefin outdoor fabric (water & stain resistant)",
      "Slimline 32mm tubular steel frame with rounded safety edges",
      "Quick-unhook safety lock for seasonal storage",
    ],
  },
  {
    id: "imperial-heritage",
    name: "The Imperial Daybed Jhula",
    tagline: "Deep-Recline 3-Seater Suspended Luxury Daybed",
    category: "indoor",
    categoryLabel: "Heritage Brass",
    //price: "₹72,000",
    image: "/images/jhula_8.png",
    images: [
      "/images/jhula_8.png",
      "/images/jhula_8.1.png",
      "/images/jhula_8.2.png",
    ],
    loadCapacity: "550 KG Tested",
    dimensions: "6.5 ft x 3.5 ft x 2.2 ft",
    material: "Royal Brass Pillars & Kiln-Dried Sheesham",
    finish: "Antique Royal Gold & Dark Mahogany",
    bestseller: false,
    featured: false,
    description: "The ultimate centerpiece for grand living rooms and double-height lobbies. Deep 3.5-foot seating allows full recline, lounging, and reading with family. Features brass finials and Chesterfield button tufting.",
    features: [
      "Massive 550kg load safety margin with 4-point suspension",
      "Hand-tufted stain-resistant royal velvet upholstery",
      "Includes 4 cylindrical bolsters and 4 square accent throw cushions",
      "Solid brass cast balusters along side and rear frames",
    ],
  },
  {
    id: "minimalist-orbit",
    name: "The Minimalist Orbit",
    tagline: "Contemporary Circular Single-Point Pod Swing",
    category: "indoor",
    categoryLabel: "Ceiling Hanging",
    //price: "₹29,500",
    image: "/images/jhula_6.png",
    images: [
      "/images/jhula_6.png",
      "/images/jhula_6.1.png",
      "/images/jhula_6.2.png",
    ],
    loadCapacity: "300 KG Tested",
    dimensions: "3.5 ft (Dia) x 2 ft (D)",
    material: "Cold-Rolled Seamless Steel Ring & Vegan Suede",
    finish: "Matte Raven Black / Warm Brass Accent",
    bestseller: false,
    featured: false,
    description: "A contemporary Scandinavian-inspired circular swing for cozy reading corners, master bedrooms, and home studios. Floats weightlessly with 360-degree silent swivel capability.",
    features: [
      "360° fluid swivel mechanism for versatile orientation",
      "Ultra-plush nesting nest cushion with goose-down feel microfiber",
      "Concealed high-tensile braided stainless steel cable",
      "Zero footprint ceiling mounting kit included",
    ],
  },
  {
    id: "verona-terrace",
    name: "The Verona Pergola Swing",
    tagline: "All-Weather Heavy Pergola Suspended Swing",
    category: "outdoor",
    categoryLabel: "Standalone Swings",
    //price: "₹42,000",
    image: "/images/jhula_1.png",
    images: [
      "/images/jhula_1.png",
      "/images/jhula_1.1.png",
    ],
    loadCapacity: "450 KG Tested",
    dimensions: "5 ft x 2.4 ft x 2.1 ft",
    material: "Treated Composite Teak & Weather-Armor Steel",
    finish: "Earthy Corten Bronze",
    bestseller: false,
    featured: false,
    description: "Built to brave torrential monsoons and intense sun. Perfect for garden pergolas, poolside decks, and rooftop patios. Zero wood rotting and zero metal rust guaranteed.",
    features: [
      "10-year rust and anti-fade exterior guarantee",
      "Water drainage slats hidden under cushion base",
      "Quick-dry outdoor reticulated foam",
      "Includes weatherproof monsoon protective cover",
    ],
  },
];

export const CRAFT_SPECS = [
  {
    number: "500+",
    unit: "KG",
    title: "Dynamic Load Tested",
    desc: "Rigid FEA stress-tested frames and laser-cut gussets withstand over half a metric ton of dynamic swing load with 4x safety factor.",
  },
  {
    number: "7",
    unit: "Stages",
    title: "Rust-Proof Treatment",
    desc: "Every metal part undergoes degreasing, zinc phosphating, and 200°C baked thermoset powder coating for lifelong anti-corrosion.",
  },
  {
    number: "100%",
    unit: "Pure",
    title: "Solid Brass & Teak",
    desc: "Zero imitation alloys or hollow veneers. We use kiln-dried seasoned Burma teakwood planks and solid forged brass bearing chains.",
  },
  {
    number: "0",
    unit: "dB",
    title: "Silent Glide Bearing",
    desc: "Custom Japanese twin-sealed ball bearings eliminate annoying metallic squeaks, delivering a whisper-quiet, frictionless glide.",
  },
];

export const STICKY_STEPS = [
  {
    step: "01",
    title: "Strong & Smooth Welding",
    subtitle: "Seamless Steel Strength",
    description:
      "Unlike standard commercial spot welding, every joint on a Sant Krupa frame is meticulously TIG welded by master fabricators with over 15 years of metallurgical experience. Joints are hand-chamfered and ground satin-smooth, ensuring zero sharp burrs and seamless strength that never fractures under cyclic oscillation.",
    spec: "Grade 304 Stainless / IS 2062 Grade High-Tensile Steel",
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
    badge: "Structural Perfection",
  },
  {
    step: "02",
    title: "Heavy Brass & Steel Chains",
    subtitle: "Smooth & Silent Swing Motion",
    description:
      "The soul of a traditional jhula lies in its chain. We hand-cast heavy-gauge solid brass links integrated with sealed stainless-steel ball bearings. Each link undergoes a 600kg pull test before assembly, delivering a rhythmic, velvet glide without metallic grinding or squeaking.",
    spec: "Up to 12mm Solid Brass Links with Sealed Japanese Bearings",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1000&q=80",
    badge: "Silent Motion Tech",
  },
  {
    step: "03",
    title: "Safe Ceiling Hook Setup",
    subtitle: "Built for Complete Peace of Mind",
    description:
      "A swing is only as safe as its ceiling anchor. Our proprietary 8mm CNC laser-cut ceiling plates distribute weight evenly across concrete slabs. Anchored using M12 Hilti expansion bolts and rubber vibration dampers, it protects your home's false ceiling while guaranteeing unmatched safety.",
    spec: "Hilti M12 Expansion Anchors with Heavy Rubber Isolators",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    badge: "Maximum Safety",
  },
  {
    step: "04",
    title: "Soft, Long-Lasting Cushions",
    subtitle: "Comfort That Keeps Its Shape",
    description:
      "Relaxation demands superior ergonomics. We combine high-density 40D polyurethane base foam with a 2-inch feather-soft memory foam topper. Upholstered in spill-resistant Belgian chenille, royal velvet, or sun-proof Olefin fabrics that maintain vibrant color for years.",
    spec: "40D High-Resilience Foam + Nanotech Liquid-Repellent Upholstery",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80",
    badge: "Cloud-Like Comfort",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dr. Ketan Patel",
    city: "Sindhu Bhavan, Ahmedabad",
    residence: "4BHK Luxury Penthouse",
    quote: "The brass finish and teakwood craftsmanship of Sant Krupa's swing became the soul of our living room. It's the first thing guests admire, and the silent glide is pure therapy after long hospital shifts.",
    rating: 5,
    swingModel: "The Royal Mirage (Ceiling)",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Priya & Rajesh Shah",
    city: "Worli, Mumbai",
    residence: "Sea-Facing High Rise",
    quote: "We were worried about installing a swing on our 28th-floor windy balcony. Sant Krupa custom-engineered a wind-stabilized chain setup. It has survived three Mumbai monsoons with zero rust!",
    rating: 5,
    swingModel: "The Horizon Balcony Nook",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Ananya Hegde",
    city: "Indiranagar, Bangalore",
    residence: "Contemporary Villa",
    quote: "Three adults can comfortably lounge together without even the slightest creek. The quality of welds and upholstery is at par with high-end Italian furniture brands, but at a fair Indian price.",
    rating: 5,
    swingModel: "The Imperial Daybed",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Vikramaditya Rathore",
    city: "Koregaon Park, Pune",
    residence: "Boutique Duplex",
    quote: "Their team coordinated seamlessly with our interior designer for the ceiling anchor during civil work. The matte charcoal finish matches our brutalist minimalist interior perfectly.",
    rating: 5,
    swingModel: "The Zen Arc Standalone",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Harshil & Tanvi Mehta",
    city: "Vesu, Surat",
    residence: "Architectural Bungalow",
    quote: "Outstanding fabrication! We ordered custom elephant-carved brass chains with hand-tufted emerald green velvet cushions. It was delivered securely in wooden crates right to our doorstep.",
    rating: 5,
    swingModel: "Custom Heritage Jhula",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80",
  },
];
