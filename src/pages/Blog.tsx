import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { posts } from "@/lib/data";
import { ArrowRight, Clock } from "lucide-react";
import polish from "@/assets/polish.webp";
import foam from "@/assets/foam.webp";
import ceramic from "@/assets/ceramic.webp";
import interior from "@/assets/interior.webp";
import bike from "@/assets/bike.webp";
import engine from "@/assets/engine.webp";

const covers = [polish, foam, ceramic, interior, bike, engine];

const Blog = () => (
  <div>
    <section className="container py-24 lg:py-32">
      <SectionHeading
        eyebrow="JOURNAL"
        title={<>DETAILING TIPS<br /><span className="text-gradient-red">FROM THE STUDIO.</span></>}
        subtitle="Care guides written for Kerala's monsoon, salt air and tropical sun. Read up before you book."
      />
    </section>

    <section className="container pb-32 lg:pb-40">
      <Reveal variant="scale-in">
        <article className="group grid lg:grid-cols-2 gap-12 border border-border bg-card overflow-hidden hover:border-primary transition-colors">
          <div className="overflow-hidden">
            <img src={covers[0]} alt={posts[0].title} className="w-full h-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-105" loading="lazy" />
          </div>
          <div className="p-10 lg:p-16 flex flex-col justify-center">
            <span className="text-xs font-display tracking-[0.3em] text-primary">FEATURED · {posts[0].category.toUpperCase()}</span>
            <h3 className="mt-3 font-display text-4xl md:text-5xl leading-none">{posts[0].title}</h3>
            <p className="mt-4 text-muted-foreground">{posts[0].excerpt}</p>
            <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" /> {posts[0].read} read
            </div>
            <a className="mt-6 inline-flex items-center gap-2 text-primary font-display tracking-widest" href="#">READ ARTICLE <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
          </div>
        </article>
      </Reveal>
    </section>

    <section className="container pb-32 lg:pb-40">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(1).map((p, i) => (
          <Reveal key={p.slug} variant="fade-in" delay={i * 80}>
            <a href="#" className="group block h-full border border-border bg-card hover:border-primary transition-all hover:-translate-y-1">
              <div className="overflow-hidden aspect-[4/3]">
                <img src={covers[i + 1]} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-6">
                <span className="text-xs font-display tracking-[0.3em] text-primary">{p.category.toUpperCase()}</span>
                <h3 className="mt-2 font-display text-2xl leading-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span><Clock className="inline h-3 w-3 mr-1" />{p.read}</span>
                  <span className="text-primary font-display tracking-widest inline-flex items-center gap-1 group-hover:gap-2 transition-all">READ <ArrowRight className="h-3 w-3" /></span>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  </div>
);

export default Blog;
