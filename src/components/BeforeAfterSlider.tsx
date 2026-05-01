import { useRef, useState } from "react";

interface Props {
  before: string;
  after: string;
  alt?: string;
}

export const BeforeAfterSlider = ({ before, after, alt = "Before and after detailing" }: Props) => {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <div
      ref={ref}
      className="relative h-[400px] md:h-[500px] w-full select-none overflow-hidden border border-border cursor-ew-resize"
      onMouseDown={(e) => { dragging.current = true; move(e.clientX); }}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <img src={after} alt={`${alt} - after`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt={`${alt} - before`} className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: "none" }} loading="lazy" />
      </div>
      <div className="absolute top-0 bottom-0 w-1 bg-primary shadow-[0_0_20px_hsl(var(--primary))]" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold animate-pulse-red">
          ⇆
        </div>
      </div>
      <span className="absolute top-4 left-4 bg-background/80 px-3 py-1 font-display tracking-widest text-sm">BEFORE</span>
      <span className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 font-display tracking-widest text-sm">AFTER</span>
    </div>
  );
};
