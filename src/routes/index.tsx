import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PlayCircle } from "lucide-react";
import { HeroSlider } from "@/components/site/HeroSlider";
import { CountUp, Eyebrow, MediaTag, SectionHead } from "@/components/site/ui";
import { clients, company, news, projects, stats, verticals } from "@/lib/site-data";
import cultureTeam from "@/assets/culture-team.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HASEY | Engineering & Contracting in Kenya" },
      {
        name: "description",
        content:
          "HASEY Engineering & Construction delivers roads, bridges, buildings and urban infrastructure across Kenya and East Africa.",
      },
      { property: "og:title", content: "HASEY | Engineering & Contracting in Kenya" },
      {
        property: "og:description",
        content: "HASEY Engineering & Construction delivers roads, bridges, buildings and urban infrastructure across Kenya and East Africa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },

    ],
  }),
  component: Home,
});

const featured = projects.slice(0, 4);

function Home() {
  return (
    <>
      <HeroSlider />

      {/* Years in operation + intro */}
      <section className="bg-background py-20 md:py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="border-l-4 border-accent pl-8">
            <div className="font-display text-7xl font-extrabold leading-none text-accent sm:text-8xl">
              <CountUp value={company.years} suffix="" />
            </div>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Years Experience Working
            </p>
          </div>
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-4xl">
              An integrated engineering & contracting group
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Founded in Nairobi in 2002, HASEY has grown from an eleven-person civil works contractor into an
              integrated group delivering roads, bridges, buildings and urban infrastructure across Kenya and the
              wider East African region.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Four delivery units and six support units operate under one accountable programme structure, backed by
              a directly employed workforce, an owned plant fleet and an in-house materials laboratory.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-secondary"
            >
              About Company <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="section-shell grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 text-center">
              <div className="font-display text-4xl font-extrabold text-accent sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Business verticals showcase */}
      <section className="bg-background py-20 md:py-24">
        <div className="section-shell">
          <SectionHead
            eyebrow="Business Verticals"
            title="Four delivery units, one accountable programme"
            intro="Each unit carries its own engineering, plant and supervision capacity, coordinated through a single group programme and quality system."
          />
        </div>
        <div className="mt-14 space-y-px">
          {verticals.map((v, i) => (
            <div
              key={v.slug}
              className={`grid items-stretch bg-card lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>a]:order-2" : ""}`}
            >
              <Link to={`/verticals/${v.slug}`} className="relative block min-h-[300px] overflow-hidden lg:min-h-[420px]">
                <MediaTag kind="photo" />
                <img
                  src={v.image}
                  alt={v.name}
                  loading="lazy"
                  width={1400}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-col justify-center gap-5 px-7 py-12 lg:px-14">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                  0{i + 1} — Delivery Unit
                </span>
                <h3 className="text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-3xl">
                  {v.name}
                </h3>
                <p className="max-w-xl text-sm leading-7 text-muted-foreground">{v.summary}</p>
                <Link
                  to={`/verticals/${v.slug}`}
                  className="inline-flex items-center gap-2 self-start border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-[0.15em] text-foreground"
                >
                  See Portfolio <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video / culture */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img
          src={cultureTeam}
          alt="HASEY site teams on a project in Kenya"
          loading="lazy"
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
        <div className="section-shell relative py-24 md:py-32">
          <Eyebrow>Our People</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl">
            Built on Kenyan engineering talent
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-primary-foreground/75">
            Over 2,400 directly employed engineers, technicians and operators — trained through our apprenticeship
            programme and promoted from within.
          </p>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-3 border border-primary-foreground/40 px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:border-accent hover:text-accent"
          >
            <PlayCircle size={20} /> Watch the company film
          </a>
        </div>
      </section>

      {/* Client logos marquee */}
      <section className="border-y border-border bg-card py-12">
        <div className="section-shell">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Key Clients & Partners
          </p>
        </div>
        <div className="marquee-mask mt-8 overflow-hidden">
          <div className="marquee-track flex w-max gap-14">
            {[...clients, ...clients].map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="font-display text-lg font-extrabold uppercase tracking-[0.12em] text-muted-foreground/60 transition-colors hover:text-accent"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Vendor CTA */}
      <section className="bg-secondary py-16 text-secondary-foreground">
        <div className="section-shell flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <Eyebrow>Supply Chain</Eyebrow>
            <h2 className="mt-3 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Register as a HASEY supplier
            </h2>
            <p className="mt-4 text-sm leading-7 text-secondary-foreground/70">
              We prequalify Kenyan suppliers, subcontractors and plant owners across all four delivery units.
            </p>
          </div>
          <Link
            to="/vendors"
            className="inline-flex shrink-0 items-center gap-2 bg-accent px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground transition-opacity hover:opacity-90"
          >
            Become a Supplier <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Iconic projects */}
      <section className="bg-background py-20 md:py-24">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Iconic Projects" title="Delivered evidence, not promises" />
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-[0.15em]"
            >
              All Projects <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="group block">
                <div className="relative overflow-hidden">
                  <MediaTag kind={p.kind} />
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{p.vertical}</p>
                <h3 className="mt-2 text-base font-bold leading-snug">{p.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {p.location} · {p.status}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News strip */}
      <section className="bg-muted py-20 md:py-24">
        <div className="section-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="News & Media" title="Latest from HASEY" />
            <Link
              to="/news"
              className="inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-xs font-bold uppercase tracking-[0.15em]"
            >
              All News <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {news.slice(0, 4).map((post) => (
              <article key={post.slug} className="flex flex-col bg-card">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-16/10 w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{post.category}</p>
                  <h3 className="text-sm font-bold leading-snug">{post.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  <Link
                    to={`/news/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-foreground hover:text-accent"
                  >
                    Read More <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
