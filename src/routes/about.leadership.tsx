import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { leadership } from "@/lib/site-data";
import cultureTeam from "@/assets/culture-team.jpg";

export const Route = createFileRoute("/about/leadership")({
  head: () => ({
    meta: [
      { title: "Leadership Team | HASEY Engineering & Construction" },
      {
        name: "description",
        content: "The executive team accountable for HASEY's delivery units, safety performance and commercial governance.",
      },
      { property: "og:title", content: "Leadership Team — HASEY" },
      { property: "og:description", content: "Meet the HASEY executive leadership." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeadershipPage,
});

function initials(name: string) {
  return name
    .split(" ")
    .filter((p) => p.length > 1)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Leadership Team"
        intro="Executive accountability for delivery, safety, commercial performance and people."
        image={cultureTeam}
      />

      <section className="py-20">
        <div className="section-shell grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((person) => (
            <article key={person.name} className="bg-card p-8">
              <div className="flex h-24 w-24 items-center justify-center bg-primary font-display text-2xl font-extrabold text-accent">
                {initials(person.name)}
              </div>
              <h2 className="mt-6 text-lg font-extrabold uppercase tracking-tight">{person.name}</h2>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{person.title}</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
