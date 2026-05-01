import { ButtonHTMLAttributes, forwardRef, useRef } from "react";
import { cn } from "@/lib/utils";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
}

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", children, ...props }, _ref) => {
    const inner = useRef<HTMLSpanElement>(null);
    const btn = useRef<HTMLButtonElement>(null);

    const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      const b = btn.current; const i = inner.current;
      if (!b || !i) return;
      const r = b.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      b.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      i.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    };
    const onLeave = () => {
      if (btn.current) btn.current.style.transform = "";
      if (inner.current) inner.current.style.transform = "";
    };

    return (
      <button
        ref={btn}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn(
          "magnetic-btn group relative inline-flex items-center justify-center gap-2 px-8 py-4 font-display text-lg tracking-widest uppercase transition-transform duration-300",
          variant === "primary"
            ? "bg-primary text-primary-foreground"
            : "border-2 border-primary text-foreground hover:text-primary-foreground",
          className
        )}
        {...props}
      >
        <span ref={inner} className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300">
          {children}
        </span>
      </button>
    );
  }
);
MagneticButton.displayName = "MagneticButton";
