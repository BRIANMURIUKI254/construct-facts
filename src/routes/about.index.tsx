import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero, Eyebrow, CountUp } from "@/components/site/ui";
import { company, stats, verticals } from "@/lib/site-data";
import heroHighway from "@/assets/hero-highway.jpg";

export const Route = createFileRoute("/about/")({
  head: () => ({
    meta: [
      { title: "Company Profile | HASEY Engineering & Construction" },
      {
        name: "description",
        content:
          "HASEY is an integrated Kenyan engineering and contracting group: 24 years, 186+ projects, 2,400+ people across four delivery units.",
      },
      { property: "og:title", content: "Company Profile — HASEY" },
      { property: "og:description", content: "History, scale and differentiators of the HASEY group." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutOverview,
});

function AboutOverview() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Company Profile"
        intro="An integrated engineering and contracting group delivering Kenya's essential infrastructure since 2002."
        image={heroHighway}
      />

      <section className="py-20">
        <div className="section-shell grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-sm leading-7 text-muted-foreground">
            <Eyebrow>Narrative</Eyebrow>
            <h2 className="text-3xl font-extrabold uppercase tracking-tight text-foreground">
              From eleven people to a national contractor
            </h2>
            <p>
              HASEY Engineering & Construction was founded in Nairobi in 2002 as a small civil works contractor. Over
              {" "}{company.years} years the group has grown into an integrated engineering and contracting business
              delivering trunk roads, bridges, public buildings and urban utility networks for national agencies,
              county governments and private developers.
            </p>
            <p>
              The group is structured around four delivery units and six support units. Each delivery unit holds its
              own engineering, supervision and plant capacity; the support units provide group-level quality, safety,
              commercial, procurement and people functions so that every project is governed the same way regardless
              of size or location.
            </p>
            <p>
              We employ our workforce directly rather than relying on labour brokerage, own our core plant fleet, and
              operate an in-house materials laboratory. That combination is what allows us to commit to a programme
              and hold it.
            </p>
            <h3 className="pt-4 text-xl font-extrabold uppercase tracking-tight text-foreground">Differentiators</h3>
            <ul className="space-y-3">
              {[
                "Directly employed workforce of 2,400+ with internal promotion pathways",
                "Owned plant fleet of 540+ units including two asphalt plants",
                "In-house materials laboratory and independent temporary works checking",
                "Certified to ISO 9001, ISO 45001 and ISO 14001",
                "1,460+ consecutive LTI-free days across active sites",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-l-2 border-accent pl-4">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-8">
            <div className="bg-primary p-8 text-primary-foreground">
              <Eyebrow>Group at a glance</Eyebrow>
              <dl className="mt-6 space-y-5">
                {stats.map((s) => (
                  <div key={s.label} className="border-b border-primary-foreground/10 pb-4">
                    <dd className="font-display text-3xl font-extrabold text-accent">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </dd>
                    <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="border border-border bg-card p-8">
              <Eyebrow>Delivery units</Eyebrow>
              <ul className="mt-5 space-y-3 text-sm">
                {verticals.map((v) => (
                  <li key={v.slug}>
                    <Link to={`/verticals/${v.slug}`} className="inline-flex items-center gap-2 hover:text-accent">
                      {v.name} <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
