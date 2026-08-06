import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-bold uppercase tracking-[0.22em] text-accent ${className}`}>{children}</p>
  );
}

export function MediaTag({ kind }: { kind: "photo" | "render" }) {
  return (
    <span className="absolute left-4 top-4 z-10 bg-primary/90 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-primary-foreground">
      {kind === "render" ? "Concept Render" : "Photo"}
    </span>
  );
}

export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const played = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || played.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || played.current) return;
        played.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1100, 1);
          setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
}) {
  return (
    <section className="relative bg-primary text-primary-foreground">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
      <div className="blueprint-grid absolute inset-0 opacity-20" />
      <div className="section-shell relative py-20 md:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold uppercase leading-[1.08] tracking-tight sm:text-5xl">
          {title}
        </h1>
        <div className="mt-6 h-0.5 w-20 bg-accent" />
        {intro && <p className="mt-6 max-w-2xl text-base leading-7 text-primary-foreground/75">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={`mt-4 text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl ${
          light ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-sm leading-7 ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function GoldButton({
  to,
  href,
  children,
}: {
  to?: string;
  href?: string;
  children: React.ReactNode;
}) {
  const cls =
    "inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground transition-opacity hover:opacity-90";
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={cls}>
      {children}
    </Link>
  );
}

export function OutlineButton({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 border border-current px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:bg-accent hover:border-accent hover:text-accent-foreground"
    >
      {children}
    </Link>
  );
}
