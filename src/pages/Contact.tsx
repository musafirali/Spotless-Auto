import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { MagneticButton } from "@/components/MagneticButton";
import { SITE, whatsappLink } from "@/lib/site";
import { services } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", vehicle: "", service: services[0].title, date: "", time: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.vehicle) {
      toast.error("Please fill name, phone and vehicle.");
      return;
    }
    const msg = `Hi Spotless Auto! I'd like to book *${form.service}* for my *${form.vehicle}* on ${form.date || "a convenient date"}${form.time ? ` at ${form.time}` : ""}.\n\nName: ${form.name}\nPhone: ${form.phone}`;
    window.open(whatsappLink(msg), "_blank");
    toast.success("Opening WhatsApp…");
  };

  return (
    <div>
      <section className="container py-24 lg:py-32">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title={<>BOOK YOUR <span className="text-gradient-red">DETAIL</span>.</>}
          subtitle="Tell us a few details and we'll continue the conversation on WhatsApp. Pickup & drop available across Kochi."
        />
      </section>

      <section className="container pb-32 lg:pb-40 grid lg:grid-cols-5 gap-12">
        <Reveal variant="slide-in-left" className="lg:col-span-3">
          <form onSubmit={submit} className="border border-border bg-card p-10 md:p-12 space-y-6">
            <div className="grid md:grid-cols-2 gap-5">
              <Field label="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <Field label="Phone Number" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required />
            </div>
            <Field label="Your Vehicle (e.g. Honda City 2021)" value={form.vehicle} onChange={(v) => setForm({ ...form, vehicle: v })} required />
            <div>
              <label className="block text-xs font-display tracking-widest text-muted-foreground mb-2">SERVICE</label>
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full bg-background border border-border px-4 py-3 focus:border-primary outline-none transition-colors">
                {services.map((s) => <option key={s.slug}>{s.title}</option>)}
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <Field label="Preferred Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
              <Field label="Preferred Time" type="time" value={form.time} onChange={(v) => setForm({ ...form, time: v })} />
            </div>
            <MagneticButton type="submit" className="w-full">
              <MessageCircle className="h-5 w-5" /> CONTINUE ON WHATSAPP
            </MagneticButton>
            <p className="text-xs text-muted-foreground text-center">By submitting you'll be redirected to WhatsApp with a pre-filled message.</p>
          </form>
        </Reveal>

        <Reveal variant="slide-in-right" delay={150} className="lg:col-span-2 space-y-4">
          <InfoCard icon={MapPin} title="VISIT THE STUDIO" lines={[SITE.address]} />
          <InfoCard icon={Phone} title="CALL" lines={[SITE.phone]} />
          <InfoCard icon={Mail} title="EMAIL" lines={[SITE.email]} />
          <InfoCard icon={Clock} title="HOURS" lines={[SITE.hours, "Sunday: Closed"]} />
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="block border border-border bg-card p-5 hover:border-primary transition-colors">
            <Instagram className="h-6 w-6 text-primary mb-2" />
            <div className="font-display tracking-widest text-sm">FOLLOW @SPOTLESSAUTO</div>
          </a>
        </Reveal>
      </section>

      <section className="container pb-32 lg:pb-40">
        <Reveal variant="scale-in">
          <div className="border border-border overflow-hidden h-[400px]">
            <iframe
              title="Spotless Auto location in Kochi"
              src="https://www.google.com/maps?q=Kakkanad,Kochi,Kerala&output=embed"
              className="w-full h-full grayscale contrast-125"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) => (
  <div>
    <label className="block text-xs font-display tracking-widest text-muted-foreground mb-2">{label.toUpperCase()}{required && <span className="text-primary"> *</span>}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required={required}
      className="w-full bg-background border border-border px-4 py-3 focus:border-primary outline-none transition-colors" />
  </div>
);

const InfoCard = ({ icon: Icon, title, lines }: { icon: any; title: string; lines: string[] }) => (
  <div className="border border-border bg-card p-5 hover:border-primary transition-colors">
    <Icon className="h-6 w-6 text-primary mb-2" />
    <div className="font-display tracking-widest text-sm mb-1">{title}</div>
    {lines.map((l, i) => <div key={i} className="text-sm text-muted-foreground">{l}</div>)}
  </div>
);

export default Contact;
