import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, ChevronRight, Download, HardHat, Menu, Ruler, ShieldCheck, X } from "lucide-react";
import logoAsset from "@/assets/hasey-logo.png.asset.json";
import heroImage from "@/assets/hasey-hero-concept.jpg";
import bridgeImage from "@/assets/hasey-site-project.jpg";
import roadImage from "@/assets/hasey-roadworks.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HASEY | Civil Engineering & Construction" },
      { name: "description", content: "HASEY delivers roads, bridges, buildings and infrastructure across East Africa with verifiable technical capacity." },
      { property: "og:title", content: "HASEY Engineering & Construction" },
      { property: "og:description", content: "Built on precision. Proven on site." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Ruler, code: "01", name: "Civil & Structural Engineering", detail: "Design, analysis, geotechnical coordination and constructability review." },
  { icon: Building2, code: "02", name: "Building Construction", detail: "Commercial, institutional and industrial delivery from substructure to handover." },
  { icon: HardHat, code: "03", name: "Roads & Infrastructure", detail: "Earthworks, drainage, pavements, bridges and associated public infrastructure." },
];

const stats = [
  { value: 12, suffix: "+", label: "Years delivering" },
  { value: 48, suffix: "", label: "Projects completed" },
  { value: 310, suffix: " km", label: "Roads built" },
  { value: 9, suffix: "", label: "Bridges delivered" },
];

function AnimatedStat({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || played) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setPlayed(true);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 900, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [played, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-primary-foreground/20 bg-primary/85 backdrop-blur-md">
        <div className="section-shell flex h-20 items-center justify-between">
          <a href="#top" aria-label="HASEY home"><img src={logoAsset.url} alt="HASEY Engineering & Construction" className="h-16 w-auto" /></a>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-primary-foreground lg:flex">
            {['About','Services','Projects','Safety','Equipment','Careers','Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="transition-colors duration-200 hover:text-accent">{item}</a>)}
          </nav>
          <a href="#contact" className="hidden items-center gap-2 bg-accent px-5 py-3 text-xs font-bold text-accent-foreground transition-colors duration-200 hover:bg-accent/90 lg:flex">START A PROJECT <ArrowRight size={15} /></a>
          <button type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="text-primary-foreground lg:hidden">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-primary-foreground/20 bg-primary px-6 py-5 text-primary-foreground lg:hidden">{['About','Services','Projects','Safety','Equipment','Careers','Contact'].map((item) => <a onClick={() => setMenuOpen(false)} key={item} href={`#${item.toLowerCase()}`} className="block border-b border-primary-foreground/10 py-3 text-sm font-semibold">{item}</a>)}</nav>}
      </header>

      <section id="top" className="relative min-h-[760px] bg-primary pt-20 text-primary-foreground">
        <img src={heroImage} alt="Concept visualization of a cable-stayed bridge and urban interchange" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/20" />
        <div className="blueprint-grid absolute inset-0 opacity-30" />
        <div className="section-shell relative flex min-h-[680px] items-end pb-20 pt-32">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-3 border-l-2 border-accent pl-4 text-xs font-semibold uppercase text-accent">Render — Concept visualization</div>
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.04] sm:text-6xl lg:text-7xl">ENGINEERING CERTAINTY.<br /><span className="text-accent">BUILT TO ENDURE.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-primary-foreground/80 sm:text-lg">Integrated civil engineering and construction delivery for roads, bridges, buildings and public infrastructure across East Africa.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 bg-accent px-6 py-4 text-sm font-bold text-accent-foreground">VIEW PROJECTS <ArrowRight size={17} /></a>
              <a href="#capabilities" className="inline-flex items-center gap-2 border border-primary-foreground/50 px-6 py-4 text-sm font-bold text-primary-foreground transition-colors duration-200 hover:bg-primary-foreground/10">CAPABILITY STATEMENT <Download size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Credentials" className="bg-secondary text-secondary-foreground">
        <div className="section-shell grid divide-y divide-primary-foreground/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[['NCA 1','Roads & Civil Works · Reg. No. 12345'],['ISO 9001:2015','QMS Certificate No. KE-10482'],['ISO 45001:2018','OH&S Certificate No. KE-22017']].map(([title,detail]) => <div key={title} className="px-6 py-7 md:px-8"><div className="text-xl font-bold text-accent">{title}</div><div className="mt-1 text-xs text-secondary-foreground/65">{detail}</div></div>)}
        </div>
      </section>

      <section id="services" className="py-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div><p className="text-xs font-bold uppercase text-accent">Technical disciplines</p><h2 className="mt-4 text-4xl font-extrabold leading-tight">CAPABILITY FROM DESIGN DESK TO HANDOVER.</h2><p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">One accountable delivery team coordinating engineering, procurement, construction, quality and commissioning.</p></div>
            <div className="border-t border-border">
              {services.map(({ icon: Icon, code, name, detail }) => <a href="#contact" key={name} className="group grid gap-4 border-b border-border py-6 transition-colors duration-200 hover:bg-muted/50 sm:grid-cols-[3rem_3rem_1fr_auto] sm:items-center sm:px-4"><span className="text-xs font-bold text-muted-foreground">{code}</span><Icon className="text-accent" /><div><h3 className="text-lg font-bold">{name}</h3><p className="mt-1 text-sm text-muted-foreground">{detail}</p></div><ChevronRight className="hidden transition-transform duration-200 group-hover:translate-x-1 sm:block" /></a>)}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="bg-primary py-24 text-primary-foreground">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <div className="relative min-h-[430px] overflow-hidden"><img src={bridgeImage} alt="Completed cable-stayed bridge during handover inspection" loading="lazy" width={1400} height={1000} className="h-full w-full object-cover" /><span className="absolute left-4 top-4 bg-primary px-3 py-2 text-[10px] font-bold uppercase text-primary-foreground">Photo — Handover</span></div>
            <div className="flex flex-col justify-between border-t-2 border-accent pt-6">
              <div><p className="text-xs font-bold uppercase text-accent">Featured case study · Completed 2024</p><h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">NYANDO RIVER BRIDGE & APPROACH ROADS</h2><p className="mt-5 text-sm leading-7 text-primary-foreground/70">A live-traffic bridge delivery requiring staged river diversion, deep foundations and wet-season programme recovery.</p></div>
              <dl className="my-8 grid grid-cols-2 gap-px bg-primary-foreground/15 text-sm">
                {[['Client','County Government'],['Value tier','KES 1B–2B'],['Duration','22 months'],['Contract','Design–Build'],['Bridge span','1.2 km'],['Road works','14.6 km']].map(([dt,dd]) => <div key={dt} className="bg-primary p-4"><dt className="text-[10px] uppercase text-primary-foreground/50">{dt}</dt><dd className="mt-1 font-semibold">{dd}</dd></div>)}
              </dl>
              <div className="space-y-4 text-sm"><p><strong className="text-accent">CHALLENGE — </strong><span className="text-primary-foreground/70">Maintain access across a flood-prone crossing while installing piled foundations.</span></p><p><strong className="text-accent">SOLUTION — </strong><span className="text-primary-foreground/70">Phased temporary works, precast deck sequencing and real-time river monitoring.</span></p><p><strong className="text-accent">OUTCOME — </strong><span className="text-primary-foreground/70">Opened three weeks early and reduced peak crossing time by 40%.</span></p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="section-shell grid grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => <div key={stat.label} className="px-5 py-10 sm:px-8"><div className="font-display text-4xl font-extrabold text-foreground"><AnimatedStat value={stat.value} suffix={stat.suffix} /></div><div className="mt-2 text-xs font-semibold uppercase text-muted-foreground">{stat.label}</div></div>)}
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase text-accent">Current portfolio</p><h2 className="mt-3 text-3xl font-extrabold">PROJECT EVIDENCE</h2></div><a href="#contact" className="hidden text-xs font-bold sm:block">VIEW ALL PROJECTS →</a></div>
          <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <article className="group relative min-h-[460px] overflow-hidden"><img src={roadImage} alt="Highway paving works in progress" loading="lazy" width={1200} height={900} className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary to-transparent p-6 pt-24 text-primary-foreground"><span className="bg-accent px-2 py-1 text-[10px] font-bold text-accent-foreground">PHOTO — SITE PROGRESS</span><h3 className="mt-3 text-2xl font-bold">Eastern Bypass Rehabilitation</h3><p className="mt-1 text-xs text-primary-foreground/70">32 km · Pavement, drainage & junction upgrades</p></div></article>
            <div className="blueprint-grid flex min-h-[300px] flex-col justify-between bg-secondary p-7 text-secondary-foreground"><span className="self-start border border-accent px-2 py-1 text-[10px] font-bold text-accent">RENDER — CONCEPT</span><div><p className="text-xs text-secondary-foreground/50">TENDER STAGE · Q4 2026</p><h3 className="mt-3 text-2xl font-bold">Industrial Logistics Hub</h3><p className="mt-3 text-sm leading-6 text-secondary-foreground/65">BIM-led design coordination for a 42,000 m² distribution and cold-chain facility.</p></div><Ruler className="h-16 w-16 text-accent/50" /></div>
          </div>
        </div>
      </section>

      <section id="safety" className="bg-muted py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div><ShieldCheck className="h-12 w-12 text-accent" /><p className="mt-8 text-xs font-bold uppercase text-accent">Health, safety & environment</p><h2 className="mt-3 text-4xl font-extrabold">ZERO HARM IS A DELIVERY REQUIREMENT.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2"><div className="border-l-2 border-accent bg-card p-6"><div className="text-4xl font-extrabold">0</div><p className="mt-2 text-sm font-semibold">Lost-time incidents</p><p className="mt-3 text-xs leading-6 text-muted-foreground">Rolling 24-month record across active sites.</p></div><div className="border-l-2 border-accent bg-card p-6"><div className="text-4xl font-extrabold">100%</div><p className="mt-2 text-sm font-semibold">Site induction coverage</p><p className="mt-3 text-xs leading-6 text-muted-foreground">Digital induction, daily toolbox talks and task-specific permits.</p></div><div className="bg-primary p-6 text-primary-foreground sm:col-span-2"><p className="text-xs font-bold text-accent">ISO 45001:2018 · CERTIFICATE KE-22017</p><p className="mt-4 text-sm leading-7 text-primary-foreground/70">Every project is governed by a site-specific HSE plan, hierarchy-of-controls review, PPE matrix, emergency response plan and weekly leading-indicator dashboard.</p></div></div>
        </div>
      </section>

      <section className="bg-accent py-14 text-accent-foreground"><div className="section-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase">Build with evidence, not assumptions.</p><h2 className="mt-2 text-3xl font-extrabold">LET'S REVIEW YOUR NEXT PROJECT.</h2></div><a href="mailto:projects@hasey.co.ke" className="inline-flex items-center gap-3 bg-primary px-6 py-4 text-sm font-bold text-primary-foreground">SEND PROJECT BRIEF <ArrowRight size={18} /></a></div></section>

      <footer id="contact" className="bg-primary py-14 text-primary-foreground"><div className="section-shell grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]"><div><img src={logoAsset.url} alt="HASEY Engineering & Construction" className="h-20 w-auto" /><p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/60">Civil engineering and construction delivery for East Africa's essential infrastructure.</p></div><div><h3 className="text-xs font-bold text-accent">HEAD OFFICE</h3><p className="mt-4 text-sm leading-7 text-primary-foreground/65">Nairobi, Kenya<br />+254 700 000 000<br />info@hasey.co.ke</p></div><div id="capabilities"><h3 className="text-xs font-bold text-accent">PROCUREMENT</h3><a href="mailto:procurement@hasey.co.ke" className="mt-4 block text-sm text-primary-foreground/65">Request capability statement</a><a href="#safety" className="mt-3 block text-sm text-primary-foreground/65">Safety & compliance</a></div></div><div className="section-shell mt-12 border-t border-primary-foreground/15 pt-6 text-[11px] text-primary-foreground/40">© 2026 HASEY Engineering & Construction. All rights reserved.</div></footer>
    </main>
  );
}
