import { Link } from "react-router-dom";
import { Instagram, Phone, Mail, MapPin, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

export const Footer = () => (
  <footer className="relative mt-32 border-t border-border bg-card">
    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
    <div className="container py-16 grid gap-10 md:grid-cols-4">
      <div>
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl tracking-widest">SPOTLESS<span className="text-primary">.</span>AUTO</span>
        </Link>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          Kochi's most obsessed auto detailing studio. Showroom-grade finishes, every single time.
        </p>
      </div>

      <div>
        <h4 className="font-display text-xl tracking-widest mb-4 text-primary">EXPLORE</h4>
        <ul className="space-y-2 text-sm">
          {["Services","Pricing","Gallery","About","Reviews","Blog","Contact"].map((l) => (
            <li key={l}>
              <Link to={`/${l.toLowerCase() === "reviews" ? "testimonials" : l.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors">
                {l}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-display text-xl tracking-widest mb-4 text-primary">VISIT</h4>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />{SITE.address}</li>
          <li className="flex gap-2"><Phone className="h-4 w-4 text-primary mt-0.5" />{SITE.phone}</li>
          <li className="flex gap-2"><Mail className="h-4 w-4 text-primary mt-0.5" />{SITE.email}</li>
          <li className="text-xs uppercase tracking-widest">{SITE.hours}</li>
        </ul>
      </div>

      <div>
        <h4 className="font-display text-xl tracking-widest mb-4 text-primary">FOLLOW</h4>
        <a href={SITE.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <Instagram className="h-5 w-5" /> @spotlessauto
        </a>
        <p className="mt-6 text-xs text-muted-foreground">
          Subscribe for monsoon-season detailing tips
        </p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-3 flex">
          <input type="email" placeholder="you@email.com" className="flex-1 bg-background border border-border px-3 py-2 text-sm focus:border-primary outline-none" />
          <button className="bg-primary text-primary-foreground px-4 font-display tracking-widest text-sm">GO</button>
        </form>
      </div>
    </div>
    <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
      © {new Date().getFullYear()} Spotless Auto · {SITE.city} · All rights reserved
    </div>
  </footer>
);
