import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { historyTimeline } from "@/lib/site-data";
import heroBuilding from "@/assets/hero-building.jpg";

export const Route = createFileRoute("/about/history")({
  head: () => ({
    meta: [
      { title: "Our History | HASEY Engineering & Construction" },
      {
        name: "description",
        content: "A timeline of HASEY's growth from a 2002 Nairobi start-up to a national engineering contractor.",
      },
      { property: "og:title", content: "Our History — HASEY" },
      { property: "og:description", content: "Twenty-four years of engineering delivery in Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Our History"
        intro="Two decades of steady, deliberate expansion of engineering capability."
        image={heroBuilding}
      />

      <section className="py-20">
        <div className="section-shell max-w-4xl">
          <ol className="relative border-l-2 border-border pl-8">
            {historyTimeline.map((item) => (
              <li key={item.year} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 border-2 border-accent bg-background" />
                <p className="font-display text-3xl font-extrabold text-accent">{item.year}</p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{item.event}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
