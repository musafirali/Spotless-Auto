import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import before from "@/assets/before.webp";
import after from "@/assets/after.webp";
import hero from "@/assets/hero-car.webp";
import interior from "@/assets/interior.webp";
import ceramic from "@/assets/ceramic.webp";
import polish from "@/assets/polish.webp";
import foam from "@/assets/foam.webp";
import bike from "@/assets/bike.webp";
import headlight from "@/assets/headlight.webp";
import engine from "@/assets/engine.webp";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { src: hero, cat: "Luxury", title: "911 Carrera — Snow Foam Wash" },
  { src: ceramic, cat: "Luxury", title: "Hydrophobic Ceramic Beading" },
  { src: interior, cat: "Sedan", title: "Mercedes Interior Restoration" },
  { src: polish, cat: "Sedan", title: "Paint Correction in Progress" },
  { src: foam, cat: "Sedan", title: "BMW 5 Series Snow Foam" },
  { src: bike, cat: "Bike", title: "Cafe Racer Tank Detail" },
  { src: headlight, cat: "SUV", title: "Headlight Restoration" },
  { src: engine, cat: "SUV", title: "Engine Bay Detail" },
];
const filters = ["All", "Sedan", "SUV", "Luxury", "Bike"];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const visible = items.filter((i) => filter === "All" || i.cat === filter);

  return (
    <div>
      <section className="container py-24 lg:py-32">
        <SectionHeading
          eyebrow="GALLERY"
          title={<>OUR <span className="text-gradient-red">WORK</span>.</>}
          subtitle="Real cars. Real transformations. No filters, no fakery."
          align="center"
        />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-6 py-3 font-display tracking-widest text-sm border transition-all",
                filter === f ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              )}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <section className="container pb-24">
        <Reveal variant="scale-in">
          <BeforeAfterSlider before={before} after={after} />
        </Reveal>
      </section>

      <section className="container pb-32 lg:pb-40">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {visible.map((item, i) => (
            <Reveal key={item.title} variant="scale-in" delay={i * 60} className={i % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""}>
              <button onClick={() => setLightbox(item.src)} className="group relative overflow-hidden block w-full h-full border border-border hover:border-primary transition-colors">
                <img src={item.src} alt={item.title} className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div>
                    <div className="text-xs font-display tracking-widest text-primary">{item.cat.toUpperCase()}</div>
                    <div className="font-display text-lg">{item.title}</div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-6 text-foreground p-2"><X className="h-8 w-8" /></button>
          <img src={lightbox} alt="Detail view" className="max-h-[90vh] max-w-[90vw] object-contain animate-scale-in" />
        </div>
      )}
    </div>
  );
};

export default Gallery;
