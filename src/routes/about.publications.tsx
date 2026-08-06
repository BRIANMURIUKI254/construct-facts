import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download } from "lucide-react";
import { PageHero } from "@/components/site/ui";
import { company, publications } from "@/lib/site-data";
import verticalRoads from "@/assets/vertical-roads.jpg";

export const Route = createFileRoute("/about/publications")({
  head: () => ({
    meta: [
      { title: "Publications & Reports | HASEY" },
      {
        name: "description",
        content: "Download the HASEY capability statement, annual review, sustainability report and QHSSE policy handbook.",
      },
      { property: "og:title", content: "Publications & Reports — HASEY" },
      { property: "og:description", content: "Company reports and downloadable documents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicationsPage,
});

function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Publications & Reports"
        intro="Company documents available to clients, consultants and prospective partners."
        image={verticalRoads}
      />

      <section className="py-20">
        <div className="section-shell grid gap-px bg-border sm:grid-cols-2">
          {publications.map((pub) => (
            <a
              key={pub.title}
              href={`mailto:${company.email}?subject=${encodeURIComponent(`Document request: ${pub.title}`)}`}
              className="group flex items-start gap-5 bg-card p-8 transition-colors hover:bg-muted"
            >
              <FileText className="mt-1 shrink-0 text-accent" size={26} />
              <div>
                <h2 className="text-base font-bold leading-snug">{pub.title}</h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">{pub.size}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-foreground group-hover:text-accent">
                  Request Document <Download size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
