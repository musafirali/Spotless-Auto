import { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionHeading = ({ eyebrow, title, subtitle, align = "left" }: Props) => (
  <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
    {eyebrow && (
      <Reveal variant="fade-in-down">
        <span className="inline-flex items-center gap-2 text-primary font-display tracking-[0.3em] text-sm">
          <span className="h-px w-8 bg-primary" /> {eyebrow}
        </span>
      </Reveal>
    )}
    <Reveal variant="slide-in-diagonal" delay={100}>
      <h2 className="font-display text-5xl md:text-7xl mt-4 leading-[1]">{title}</h2>
    </Reveal>
    {subtitle && (
      <Reveal variant="fade-in" delay={200}>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">{subtitle}</p>
      </Reveal>
    )}
  </div>
);
