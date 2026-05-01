import { Car, Sparkles, Shield, Wand2, Cog, Lightbulb, Bike } from "lucide-react";
import interior from "@/assets/interior.webp";
import ceramic from "@/assets/ceramic.webp";
import polish from "@/assets/polish.webp";
import foam from "@/assets/foam.webp";
import bike from "@/assets/bike.webp";
import headlight from "@/assets/headlight.webp";
import engine from "@/assets/engine.webp";

export const services = [
  {
    slug: "exterior",
    icon: Car,
    title: "Exterior Detailing",
    short: "Snow foam, decontamination, hand wash & wax.",
    desc: "A full multi-stage exterior treatment using snow foam pre-soak, two-bucket hand wash, iron decontamination, clay bar and a protective wax sealant. Your paint comes out glassy and protected.",
    duration: "3 – 4 hrs",
    from: 2499,
    image: foam,
  },
  {
    slug: "interior",
    icon: Sparkles,
    title: "Interior Deep Clean",
    short: "Steam, shampoo & leather conditioning.",
    desc: "Vacuum, hot-water steam extraction on fabrics, leather cleaning + conditioning, dashboard restoration and antibacterial fogging. Smells, stains and grime — gone.",
    duration: "4 – 5 hrs",
    from: 2999,
    image: interior,
  },
  {
    slug: "ceramic",
    icon: Shield,
    title: "Ceramic Coating",
    short: "9H gloss & hydrophobic protection up to 5 years.",
    desc: "Professional 9H ceramic coating bonded to your clear coat. Repels water, dirt and UV, and gives an unmatched mirror gloss. Multiple thickness options.",
    duration: "2 – 3 days",
    from: 19999,
    image: ceramic,
  },
  {
    slug: "paint-correction",
    icon: Wand2,
    title: "Paint Correction",
    short: "Remove swirls, holograms & light scratches.",
    desc: "Multi-stage machine polishing performed under proper lighting. Restores depth, removes oxidation and prepares the surface for ceramic protection.",
    duration: "1 – 2 days",
    from: 7999,
    image: polish,
  },
  {
    slug: "engine",
    icon: Cog,
    title: "Engine Bay Detail",
    short: "Safe degrease, dress and protect.",
    desc: "Sensitive electronics are masked, then a controlled degrease and steam clean restores your bay. Plastic and rubber are dressed for that factory-fresh look.",
    duration: "1 – 2 hrs",
    from: 1499,
    image: engine,
  },
  {
    slug: "headlight",
    icon: Lightbulb,
    title: "Headlight Restoration",
    short: "From foggy & yellow to crystal clear.",
    desc: "Wet-sand, polish and UV-seal your headlights. Brighter beams, safer night drives and a much fresher front-end look.",
    duration: "1 hr",
    from: 1299,
    image: headlight,
  },
  {
    slug: "bike",
    icon: Bike,
    title: "Bike Detailing",
    short: "Royal Enfield to superbike — full pamper.",
    desc: "Tank polish, chain clean, chrome restoration and ceramic-style sealant. Your ride leaves looking showroom-ready.",
    duration: "2 – 3 hrs",
    from: 1799,
    image: bike,
  },
];

export const packages = [
  {
    name: "Express Shine",
    tagline: "Quick refresh",
    price: 1999,
    duration: "90 min",
    features: [
      "Foam wash & rinse",
      "Tyre & rim clean",
      "Quick interior vacuum",
      "Spray wax finish",
      "Glass cleaning",
    ],
  },
  {
    name: "Signature Detail",
    tagline: "Most popular",
    price: 5999,
    duration: "Half day",
    popular: true,
    features: [
      "Everything in Express",
      "Clay bar decontamination",
      "Interior shampoo & steam",
      "Leather conditioning",
      "3-month sealant",
      "Engine bay dressing",
    ],
  },
  {
    name: "Showroom Treatment",
    tagline: "Full transformation",
    price: 12999,
    duration: "Full day",
    features: [
      "Everything in Signature",
      "Single-stage paint correction",
      "Headlight restoration",
      "Antibacterial cabin fog",
      "6-month wax sealant",
      "Wheel face polish",
    ],
  },
  {
    name: "Ceramic Pro",
    tagline: "Long-term protection",
    price: 24999,
    duration: "2 days",
    features: [
      "Full paint correction",
      "9H ceramic coating",
      "Wheel & glass coating",
      "Interior fabric coating",
      "Up to 5 years protection",
      "Annual top-up included",
    ],
  },
];

export const testimonials = [
  { name: "Arjun Menon", car: "BMW 3 Series", rating: 5, text: "These guys are obsessed. My 4-year-old Beemer looks better than the day I bought it. The ceramic coating beads water like crazy after Kochi rains." },
  { name: "Priya Nair", car: "Hyundai Creta", rating: 5, text: "Booked the Signature Detail before a road trip. Spotless picked the car up from Edappally and dropped it back the same evening. Worth every rupee." },
  { name: "Rahul Thomas", car: "Royal Enfield Interceptor", rating: 5, text: "Took my bike in for tank polish and chrome restoration. The team treats every vehicle like it's their own. Already booked my next session." },
  { name: "Anjali K.", car: "Mercedes GLA", rating: 5, text: "The interior deep clean removed coffee stains I thought were permanent. Cabin smells brand new. Highly recommend." },
  { name: "Vivek Pillai", car: "Mahindra Thar", rating: 5, text: "After every off-road trip, Spotless brings my Thar back to life. They actually understand mud, salt and Kerala humidity." },
  { name: "Sneha Raj", car: "Volkswagen Polo", rating: 5, text: "Paint correction removed swirl marks I'd lived with for years. Honest pricing, on-time delivery, and the team explains everything." },
];

export const posts = [
  { slug: "monsoon-care", title: "Surviving Kerala Monsoon — A Detailer's Guide", excerpt: "Acidic rain, humidity and pollen season can wreck your paint in weeks. Here's how to fight back.", category: "Paint Care", read: "5 min" },
  { slug: "salt-air-coastal", title: "Coastal Kochi: Why Salt Air Eats Your Car", excerpt: "Living near the backwaters? Your chrome and brake rotors are paying the price. Protect them.", category: "Protection", read: "4 min" },
  { slug: "ceramic-myths", title: "5 Ceramic Coating Myths Debunked", excerpt: "No, ceramic isn't bulletproof. And no, your car won't stay clean forever. Truth, finally.", category: "Ceramic", read: "6 min" },
  { slug: "interior-care", title: "Daily Habits That Save Your Interior", excerpt: "Three minutes a week is the difference between a fresh cabin and a $300 deep clean.", category: "Interior", read: "3 min" },
  { slug: "wheel-care", title: "Wheel Brake Dust: The Silent Killer", excerpt: "Iron particles burn into your wheel finish. Here's the routine pros use to stop it.", category: "Wheels", read: "4 min" },
  { slug: "diy-vs-pro", title: "DIY vs Pro Detailing: When to Splurge", excerpt: "Some jobs are perfect for a Sunday morning. Others will cost you more if you try alone.", category: "Tips", read: "5 min" },
];
