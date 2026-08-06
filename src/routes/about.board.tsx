import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { board } from "@/lib/site-data";
import verticalBuildings from "@/assets/vertical-buildings.jpg";

export const Route = createFileRoute("/about/board")({
  head: () => ({
    meta: [
      { title: "Board of Directors | HASEY Engineering & Construction" },
      {
        name: "description",
        content: "The HASEY board provides governance oversight of strategy, risk, audit and safety performance.",
      },
      { property: "og:title", content: "Board of Directors — HASEY" },
      { property: "og:description", content: "Governance and oversight at HASEY." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BoardPage,
});

function BoardPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Board of Directors"
        intro="Independent oversight of strategy, risk, audit and safety performance."
        image={verticalBuildings}
      />

      <section className="py-20">
        <div className="section-shell max-w-4xl">
          <ul className="divide-y divide-border border-y border-border">
            {board.map((member) => (
              <li key={member.name} className="flex flex-wrap items-center justify-between gap-3 py-6">
                <span className="text-lg font-extrabold uppercase tracking-tight">{member.name}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{member.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-sm leading-7 text-muted-foreground">
            The board meets quarterly and operates through an audit and risk committee and a health, safety and
            environment committee. Both committees are chaired by non-executive directors.
          </p>
        </div>
      </section>
    </>
  );
}
