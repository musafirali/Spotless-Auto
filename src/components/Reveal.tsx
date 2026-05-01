import { useEffect, useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "fade-in" | "slide-in-left" | "slide-in-right" | "slide-in-diagonal" | "scale-in" | "fade-in-down";

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export const Reveal = ({ children, variant = "fade-in", delay = 0, className, as: Tag = "div" }: Props) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const Component = Tag as any;
  return (
    <Component
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={cn(visible ? `animate-${variant}` : "opacity-0", className)}
    >
      {children}
    </Component>
  );
};
