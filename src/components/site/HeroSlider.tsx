import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/lib/site-data";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (dir: number) => setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length);

  return (
    <section
      className="relative min-h-[640px] overflow-hidden bg-primary text-primary-foreground md:min-h-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured projects"
    >
      {heroSlides.map((slide, i) => (
        <div
          key={slide.headline}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index}
        >
          <img
            src={slide.image}
            alt={slide.eyebrow}
            width={1920}
            height={1088}
            {...(i === 0 ? {} : { loading: "lazy" as const })}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
        </div>
      ))}

      <div className="section-shell relative flex min-h-[640px] items-end pb-24 pt-28 md:min-h-[760px]">
        <div className="max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-accent">
            {heroSlides[index]!.eyebrow}
          </p>
          <div className="mt-4 h-0.5 w-16 bg-accent" />
          <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {heroSlides[index]!.headline}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-primary-foreground/80">{heroSlides[index]!.body}</p>
          <Link
            to={heroSlides[index]!.cta.to}
            className="mt-9 inline-flex items-center gap-2 bg-accent px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground transition-opacity hover:opacity-90"
          >
            {heroSlides[index]!.cta.label} <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="section-shell absolute inset-x-0 bottom-8 flex items-center justify-between">
        <div className="flex gap-2">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.headline}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`h-1 transition-all ${i === index ? "w-10 bg-accent" : "w-5 bg-primary-foreground/35"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="border border-primary-foreground/30 p-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="border border-primary-foreground/30 p-2.5 transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
