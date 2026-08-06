import { createFileRoute } from "@tanstack/react-router";
import { Compass, Flag, ShieldCheck, Users, Wrench, Leaf } from "lucide-react";
import { PageHero, Eyebrow } from "@/components/site/ui";
import verticalBridges from "@/assets/vertical-bridges.jpg";

export const Route = createFileRoute("/about/vision")({
  head: () => ({
    meta: [
      { title: "Vision, Mission & Values | HASEY" },
      {
        name: "description",
        content: "The vision, mission and six operating values that govern how HASEY delivers every project.",
      },
      { property: "og:title", content: "Vision, Mission & Values — HASEY" },
      { property: "og:description", content: "What HASEY commits to on every site." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisionPage,
});

const values = [
  { icon: ShieldCheck, name: "Safety First", detail: "No programme milestone justifies an unsafe act. Zero harm is a delivery requirement." },
  { icon: Wrench, name: "Technical Rigour", detail: "Decisions are made from calculations, test results and survey data — not assumptions." },
  { icon: Flag, name: "Accountability", detail: "One named delivery lead owns every project from award through defects liability." },
  { icon: Users, name: "Our People", detail: "We train, promote and retain Kenyan engineering talent within the group." },
  { icon: Leaf, name: "Environmental Care", detail: "Every site operates to an approved environmental and social management plan." },
  { icon: Compass, name: "Integrity", detail: "Transparent procurement, honest reporting and no tolerance for facilitation payments." },
];

function VisionPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Vision, Mission & Values"
        intro="What we are building towards, and the standards that govern how we get there."
        image={verticalBridges}
      />

      <section className="py-20">
        <div className="section-shell grid gap-8 md:grid-cols-2">
          <div className="bg-primary p-10 text-primary-foreground">
            <Eyebrow>Vision</Eyebrow>
            <p className="mt-5 text-2xl font-extrabold uppercase leading-snug tracking-tight">
              To be East Africa's most trusted engineering and contracting group.
            </p>
          </div>
          <div className="bg-secondary p-10 text-secondary-foreground">
            <Eyebrow>Mission</Eyebrow>
            <p className="mt-5 text-2xl font-extrabold uppercase leading-snug tracking-tight">
              To deliver durable infrastructure safely, on programme and to specification — using Kenyan talent.
            </p>
          </div>
        </div>

        <div className="section-shell mt-16">
          <Eyebrow>Our Values</Eyebrow>
          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, name, detail }) => (
              <div key={name} className="bg-card p-8">
                <Icon className="text-accent" size={28} />
                <h3 className="mt-6 text-lg font-extrabold uppercase tracking-tight">{name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
