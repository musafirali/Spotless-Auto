import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Counter } from "@/components/Counter";
import hero from "@/assets/hero-car.webp";
import { Award, Droplets, Leaf, Wrench } from "lucide-react";

const milestones = [
  { y: "2019", t: "Started in a single garage in Kakkanad with one polisher and a lot of obsession." },
  { y: "2020", t: "Crossed 500 cars detailed. Added a dedicated interior bay." },
  { y: "2022", t: "Became Kerala's first studio with closed-loop water reclaim." },
  { y: "2023", t: "Certified ceramic coating partner. Expanded to 4 detailing bays." },
  { y: "2025", t: "4,000+ cars later, still treating each one like our own." },
];

const About = () => (
  <div>
    <section className="relative h-[60vh] -mt-20 overflow-hidden">
      <img src={hero} alt="Spotless Auto studio in Kochi" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
      <div className="container relative h-full flex items-end pb-12 pt-20">
        <Reveal variant="slide-in-diagonal">
          <h1 className="font-display text-6xl md:text-8xl leading-none">
            ABOUT<br /><span className="text-gradient-red">SPOTLESS.</span>
          </h1>
        </Reveal>
      </div>
    </section>

    <section className="container py-24 lg:py-32 grid lg:grid-cols-2 gap-16">
      <Reveal variant="slide-in-left">
        <div>
          <span className="text-primary font-display tracking-[0.3em] text-sm">OUR STORY</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-none">BUILT IN KOCHI, FOR KOCHI'S DRIVERS.</h2>
        </div>
      </Reveal>
      <Reveal variant="slide-in-right" delay={150}>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>Spotless Auto started in 2019 with a simple frustration: nobody in Kochi was treating cars the way we'd seen detailers treat them abroad. So we built it ourselves.</p>
          <p>Six years later, our climate-controlled studio in Kakkanad has corrected, coated and pampered thousands of vehicles — from monsoon-battered Marutis to brand-new ceramic-coated Porsches.</p>
          <p>We're a small team, all car people, who genuinely care about the craft. No upselling, no shortcuts, just honest detailing.</p>
        </div>
      </Reveal>
    </section>

    <section className="container py-24 lg:py-32">
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { i: Award, n: 6, s: "+ yrs", l: "Experience" },
          { i: Wrench, n: 4, s: "", l: "Detailing Bays" },
          { i: Droplets, n: 95, s: "%", l: "Water Reclaimed" },
          { i: Leaf, n: 100, s: "%", l: "Eco Products" },
        ].map((s, idx) => (
          <Reveal key={s.l} variant="scale-in" delay={idx * 100}>
            <div className="border border-border bg-card p-6 text-center">
              <s.i className="h-8 w-8 mx-auto text-primary mb-3" />
              <div className="font-display text-5xl text-gradient-red"><Counter to={s.n} suffix={s.s} /></div>
              <div className="mt-1 font-display tracking-widest text-sm text-muted-foreground">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="container py-24 lg:py-32">
      <SectionHeading eyebrow="OUR JOURNEY" title={<>THE <span className="text-gradient-red">TIMELINE</span>.</>} />
      <div className="mt-16 relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
        {milestones.map((m, i) => (
          <Reveal key={m.y} variant={i % 2 === 0 ? "slide-in-left" : "slide-in-right"} delay={i * 100}>
            <div className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 mb-16 ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className={`absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-background animate-pulse-red top-1`} />
              <div className={i % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"}>
                <div className="font-display text-4xl text-gradient-red">{m.y}</div>
              </div>
              <div className={i % 2 === 0 ? "md:pl-8" : "md:text-right md:pr-8"}>
                <p className="text-muted-foreground">{m.t}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="container py-24 lg:py-32">
      <SectionHeading eyebrow="THE TOOLKIT" title={<>OBSESSIVE ABOUT <span className="text-gradient-red">EQUIPMENT</span>.</>} />
      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {[
          { t: "Rupes Bigfoot", d: "Pro-grade dual-action polishers for swirl-free correction." },
          { t: "Koch-Chemie", d: "German-engineered shampoos, sealants and decontamination." },
          { t: "Gtechniq Crystal Serum", d: "9H ceramic coatings with up to 5-year protection." },
          { t: "Tornador Z-020", d: "Compressed-air interior cleaning for crevice-deep results." },
          { t: "IR Drying Lamps", d: "Curing under controlled heat for flawless ceramic bonding." },
          { t: "Filtered Water", d: "Closed-loop, RO-filtered water — zero spotting." },
        ].map((e, i) => (
          <Reveal key={e.t} variant="fade-in" delay={i * 80}>
            <div className="border border-border bg-card p-6 hover:border-primary transition-colors h-full">
              <h4 className="font-display text-2xl">{e.t}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{e.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  </div>
);

export default About;
