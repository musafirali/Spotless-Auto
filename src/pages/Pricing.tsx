import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { packages } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { Check, Star } from "lucide-react";

const Pricing = () => (
  <div>
    <section className="container py-24 lg:py-32">
      <SectionHeading
        eyebrow="PACKAGES"
        title={<>HONEST PRICING,<br /><span className="text-gradient-red">NO SURPRISES.</span></>}
        subtitle="Pick a tier or mix-and-match. Every package can be customised — just message us on WhatsApp."
        align="center"
      />
    </section>

    <section className="container pb-32 lg:pb-40">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {packages.map((p, i) => (
          <Reveal key={p.name} variant="fade-in" delay={i * 100}>
            <div className={`relative h-full flex flex-col border bg-card p-8 transition-all hover:-translate-y-2 ${p.popular ? "border-primary red-glow" : "border-border hover:border-primary"}`}>
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 text-xs font-display tracking-widest flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current" /> MOST POPULAR
                </span>
              )}
              <span className="text-xs font-display tracking-[0.3em] text-primary">{p.tagline.toUpperCase()}</span>
              <h3 className="mt-2 font-display text-3xl">{p.name}</h3>
              <div className="mt-6">
                <span className="font-display text-5xl text-gradient-red">₹{p.price.toLocaleString()}</span>
                <div className="text-xs text-muted-foreground mt-1 font-display tracking-widest">{p.duration.toUpperCase()}</div>
              </div>
              <ul className="mt-6 space-y-2 text-sm flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />{f}</li>
                ))}
              </ul>
              <a href={whatsappLink(`Hi Spotless Auto! I'd like to book the ${p.name} package.`)} target="_blank" rel="noreferrer" className="mt-8">
                <MagneticButton variant={p.popular ? "primary" : "outline"} className="w-full">CHOOSE</MagneticButton>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="container pb-32 lg:pb-40">
      <Reveal variant="slide-in-diagonal">
        <div className="border border-border bg-card p-12 md:p-16">
          <h3 className="font-display text-3xl">ADD-ONS</h3>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              ["Headlight Restoration", 1299],
              ["Engine Bay Detail", 1499],
              ["Pet Hair Removal", 999],
              ["Odour Removal Fog", 799],
              ["Wheel Face Polish", 1499],
              ["Glass Hydrophobic Coat", 1999],
            ].map(([name, price]) => (
              <div key={name as string} className="flex justify-between border-b border-border pb-4">
                <span>{name}</span>
                <span className="font-display text-primary">₹{(price as number).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  </div>
);

export default Pricing;
