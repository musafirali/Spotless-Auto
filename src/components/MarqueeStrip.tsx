interface Props {
  items: string[];
}

export const MarqueeStrip = ({ items }: Props) => {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-6">
      <div className="flex animate-marquee whitespace-nowrap gap-16 will-change-transform">
        {doubled.map((it, i) => (
          <span key={i} className="font-display text-3xl md:text-4xl text-muted-foreground hover:text-primary transition-colors">
            {it} <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
