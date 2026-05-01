import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { MagneticButton } from "@/components/MagneticButton";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SectionHeading } from "@/components/SectionHeading";
import { Link } from "react-router-dom";
import { ArrowRight, Star, ChevronDown } from "lucide-react";
import hero from "@/assets/hero-car.webp";
import before from "@/assets/before.webp";
import after from "@/assets/after.webp";
import { services, testimonials } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

const Home = () => {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[100svh] -mt-20 flex items-center overflow-hidden">
        <img
          src={hero}
          alt="Black sports car being detailed in Kochi"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        {/* Subtle, clean overlay — darker on mobile for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 sm:via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

        <div className="relative z-10 container w-full pt-28 pb-20 md:py-32">
          <div className="max-w-3xl">
            <Reveal variant="fade-in-down">
              <span className="inline-flex items-center gap-3 text-primary font-display tracking-[0.3em] text-xs sm:text-sm">
                <span className="h-px w-8 bg-primary" /> KOCHI · KERALA · EST. 2019
              </span>
            </Reveal>
            <Reveal variant="fade-in" delay={150}>
              <h1 className="font-display mt-5 leading-[0.9] text-[3.25rem] sm:text-7xl md:text-8xl xl:text-9xl">
                KOCHI'S MOST<br />
                <span className="text-gradient-red">OBSESSED</span><br />
                DETAILERS.
              </h1>
            </Reveal>
            <Reveal variant="fade-in" delay={300}>
              <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
                Ceramic coating, paint correction & showroom-grade detailing for cars and bikes — done by a team that genuinely cares about every panel.
              </p>
            </Reveal>
            <Reveal variant="fade-in" delay={450}>
              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <a
                  href={whatsappLink("Hi Spotless Auto! I'd like to book a detailing slot.")}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto"
                >
                  <MagneticButton className="w-full sm:w-auto justify-center">
                    BOOK ON WHATSAPP <ArrowRight className="h-5 w-5" />
                  </MagneticButton>
                </a>
                <Link to="/services" className="w-full sm:w-auto">
                  <MagneticButton variant="outline" className="w-full sm:w-auto justify-center">
                    EXPLORE SERVICES
                  </MagneticButton>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] tracking-[0.3em] font-display">SCROLL</span>
          <ChevronDown className="animate-bounce h-4 w-4" />
        </div>
      </section>

      {/* MARQUEE */}
      <MarqueeStrip items={["BMW", "MERCEDES", "AUDI", "PORSCHE", "JAGUAR", "RANGE ROVER", "LEXUS", "VOLVO", "ROYAL ENFIELD", "DUCATI"]} />

      {/* STATS */}
      <section className="container py-32 lg:py-40">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { n: 4200, s: "+", l: "Cars Detailed" },
            { n: 6, s: " yrs", l: "On The Road" },
            { n: 980, s: "+", l: "5★ Reviews" },
            { n: 100, s: "%", l: "Obsession" },
          ].map((s, i) => (
            <Reveal key={s.l} variant="scale-in" delay={i * 100}>
              <div className="relative border border-border bg-card p-8 group hover:border-primary transition-colors">
                <div className="absolute top-0 left-0 h-1 w-0 bg-primary group-hover:w-full transition-all duration-500" />
                <div className="font-display text-6xl md:text-7xl text-gradient-red">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="mt-2 font-display tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="container py-32 lg:py-40">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title={<>OBSESSIVE CARE,<br /><span className="text-gradient-red">EVERY DETAIL.</span></>}
          subtitle="From a quick express shine to a 5-year ceramic coating — we've got the experience and the tools to do it right."
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((s, i) => (
            <Reveal key={s.slug} variant="fade-in" delay={i * 80}>
              <div className="group relative overflow-hidden border border-border bg-card hover:border-primary transition-all h-full">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={s.image} alt={s.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-6">
                  <s.icon className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-display text-2xl tracking-wide">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-display tracking-widest text-muted-foreground">FROM ₹{s.from.toLocaleString()}</span>
                    <Link to="/services" className="text-primary text-sm font-display tracking-widest inline-flex items-center gap-1 group-hover:gap-3 transition-all">VIEW <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="container py-32 lg:py-40">
        <SectionHeading
          eyebrow="THE PROOF"
          title={<>SEE THE <span className="text-gradient-red">DIFFERENCE</span>.</>}
          subtitle="Drag the slider. This is what a single Showroom Treatment session looks like."
          align="center"
        />
        <div className="mt-16 max-w-5xl mx-auto">
          <Reveal variant="scale-in">
            <BeforeAfterSlider before={before} after={after} />
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIAL TEASER */}
      <section className="container py-32 lg:py-40">
        <SectionHeading eyebrow="WORDS FROM CLIENTS" title={<>LOVED BY <span className="text-gradient-red">DRIVERS</span> ACROSS KOCHI.</>} />
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.name} variant="fade-in" delay={i * 100}>
              <div className="border border-border bg-card p-8 h-full hover:border-primary transition-colors">
                <div className="flex gap-1 text-primary mb-4">
                  {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-foreground/90 leading-relaxed">"{t.text}"</p>
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="font-display text-xl tracking-wide">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.car}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-32 lg:py-40">
        <div className="relative overflow-hidden border border-border bg-card p-16 md:p-24 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.25),transparent_60%)]" />
          <div className="relative">
            <Reveal variant="slide-in-diagonal">
              <h2 className="font-display text-5xl md:text-7xl">READY TO SEE YOUR CAR <span className="text-gradient-red">SHINE?</span></h2>
            </Reveal>
            <Reveal variant="fade-in" delay={200}>
              <p className="mt-6 text-muted-foreground max-w-xl mx-auto">Slots fill up fast on weekends. Drop us a WhatsApp and we'll get you sorted.</p>
            </Reveal>
            <Reveal variant="fade-in" delay={300}>
              <div className="mt-10 inline-block">
                <a href={whatsappLink("Hi Spotless Auto! I'd like to book a detailing slot.")} target="_blank" rel="noreferrer">
                  <MagneticButton>BOOK NOW <ArrowRight /></MagneticButton>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
