import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/lib/data";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const Testimonials = () => {
  const [idx, setIdx] = useState(0);
  const cur = testimonials[idx];

  return (
    <div>
      <section className="container py-24 lg:py-32">
        <SectionHeading
          eyebrow="REVIEWS"
          title={<>WHAT KOCHI <span className="text-gradient-red">DRIVERS</span> SAY.</>}
          subtitle="Hundreds of 5-star reviews and counting. Here's a few in their own words."
          align="center"
        />
      </section>

      <section className="container pb-24">
        <Reveal variant="scale-in">
          <div className="relative max-w-4xl mx-auto border border-border bg-card p-12 md:p-20">
            <Quote className="absolute top-8 left-8 h-16 w-16 text-primary/20" />
            <div className="relative">
              <div className="flex gap-1 text-primary justify-center">
                {[...Array(cur.rating)].map((_, i) => <Star key={i} className="h-6 w-6 fill-current" />)}
              </div>
              <p className="mt-8 font-display text-2xl md:text-4xl leading-snug text-center">"{cur.text}"</p>
              <div className="mt-10 text-center">
                <div className="font-display text-2xl tracking-wide">{cur.name}</div>
                <div className="text-muted-foreground">{cur.car}</div>
              </div>
            </div>
            <div className="mt-12 flex items-center justify-center gap-4">
              <button onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)} className="p-3 border border-border hover:border-primary hover:text-primary transition-colors"><ChevronLeft /></button>
              <span className="font-display tracking-widest text-sm text-muted-foreground">{String(idx + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</span>
              <button onClick={() => setIdx((idx + 1) % testimonials.length)} className="p-3 border border-border hover:border-primary hover:text-primary transition-colors"><ChevronRight /></button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container pb-32 lg:pb-40">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} variant="fade-in" delay={i * 60}>
              <button onClick={() => setIdx(i)} className="text-left w-full h-full border border-border bg-card p-6 hover:border-primary transition-colors">
                <div className="flex gap-1 text-primary mb-3">
                  {[...Array(t.rating)].map((_, idx2) => <Star key={idx2} className="h-3 w-3 fill-current" />)}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="font-display tracking-wide">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.car}</div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container pb-32 lg:pb-40">
        <Reveal variant="slide-in-diagonal">
          <div className="border border-primary bg-card p-12 md:p-16 text-center red-glow">
            <div className="text-6xl font-display text-gradient-red">4.9 / 5</div>
            <div className="mt-4 text-muted-foreground">Average Google rating · 980+ reviews</div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Testimonials;
