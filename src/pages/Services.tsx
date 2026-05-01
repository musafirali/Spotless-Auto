import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { services } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { Clock, IndianRupee, Check } from "lucide-react";

const Services = () => (
  <div>
    <section className="container py-24 lg:py-32">
      <SectionHeading
        eyebrow="OUR SERVICES"
        title={<>EVERY SERVICE,<br /><span className="text-gradient-red">CRAFTED OBSESSIVELY.</span></>}
        subtitle="Seven core services covering everything from a quick refresh to multi-day ceramic transformations. All performed in our climate-controlled Kakkanad studio."
      />
    </section>

    <div className="space-y-0">
      {services.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={s.slug} className="relative border-t border-border">
            <div className="container py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
              <Reveal variant={flip ? "slide-in-right" : "slide-in-left"} className={flip ? "lg:order-2" : ""}>
                <div className="relative group overflow-hidden">
                  <img src={s.image} alt={s.title} className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 font-display tracking-widest text-sm">
                    0{i + 1}
                  </div>
                </div>
              </Reveal>
              <Reveal variant={flip ? "slide-in-left" : "slide-in-right"} delay={150}>
                <div>
                  <s.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-display text-5xl md:text-6xl leading-none">{s.title}</h3>
                  <p className="mt-5 text-muted-foreground leading-relaxed text-lg">{s.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-6">
                    <div className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /><span className="font-display tracking-widest text-sm">{s.duration}</span></div>
                    <div className="flex items-center gap-2"><IndianRupee className="h-5 w-5 text-primary" /><span className="font-display tracking-widest text-sm">FROM ₹{s.from.toLocaleString()}</span></div>
                  </div>
                  <div className="mt-8">
                    <a href={whatsappLink(`Hi Spotless Auto! I'm interested in your ${s.title} service.`)} target="_blank" rel="noreferrer">
                      <MagneticButton>BOOK THIS SERVICE</MagneticButton>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>

    <section className="container py-32 lg:py-40">
      <Reveal variant="scale-in">
        <div className="border border-border bg-card p-12 md:p-16">
          <h3 className="font-display text-3xl md:text-4xl">WHAT'S INCLUDED, <span className="text-gradient-red">ALWAYS.</span></h3>
          <div className="mt-8 grid md:grid-cols-2 gap-4 text-muted-foreground">
            {["Pickup & drop within Kochi","pH-balanced premium products","Microfiber-only contact","Two-bucket method","Climate-controlled studio","Photo report after every job"].map((f) => (
              <div key={f} className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" />{f}</div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  </div>
);

export default Services;
