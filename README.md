# HASEY Blueprint

HASEY Engineering & Construction — Revised Website Prompt (v2)

This revises the earlier prompt after reviewing a live draft. It keeps the brand palette but fixes what makes the current build feel generic/unfinished and adds what's actually expected in the civil-engineering/construction sector.

1. What was wrong with the draft (fix these first)

Animated stat counters showing "0" — the count-up effect is firing before real data loads. Stats must be hard-coded values (e.g. "12+ Years", "48 Projects Completed", "310 km Roads Built", "9 Bridges Delivered") that count up from 0 on scroll-into-view — never sit at 0 as a default/failed state.

All-3D, zero real photography — construction clients trust evidence of built work over renders. Every "Completed" project MUST use real site photography (progress photos, drone shots, handover photos). Reserve 3D renders strictly for upcoming/ongoing/tender-stage projects, and label them clearly as "Render — Concept" vs "Photo — Site Progress." Mixing real and rendered without labels reads as dishonest in this industry.

Templated section rhythm — hero → icon grid → stat bar → card carousel → quotes → logo strip is the default AI-builder pattern and reads as such. Break the rhythm: vary section widths, use asymmetric two-column layouts, full-bleed image breaks, and a denser technical layout in places (see Section 3).

No verifiable credentials — certifications are listed as plain text badges only. Add: NCA registration number, ISO certificate numbers, named lead engineers with their registration numbers (e.g. "Eng. J. Mwangi — EBK Reg. No. XXXX"), and a downloadable capability statement / company profile PDF.

Case studies with no numbers — "Completed 2024" alone isn't a case study. Every flagship project needs: contract value tier, duration, client, engineering challenge, solution, and the outcome metric (e.g. "reduced congestion by 40%", "1.2km span, completed 3 weeks early").

2. Brand Palette (unchanged)

Primary Navy: #12141C · Secondary Navy: #1E2230 · Signature Gold: #C9972E

Gold Gradient: #F0C36B → #B8860B · Off-White: #F7F6F3 · Slate Gray: #6B7280

Headings: bold geometric sans (Montserrat/Poppins, heavy, wide tracking). Body: Inter/Söhne.

3. Design Direction — Look More Like a Real Engineering Firm

Denser information hierarchy. Engineering/construction buyers (procurement officers, developers, government) scan for facts, not vibes. Favor data tables, spec sheets, and labeled diagrams over decorative whitespace-heavy sections.

Editorial, asymmetric layout for the homepage and project pages — e.g. large image left / stacked facts-list right, not centered card grids everywhere.

Technical drawing motifs as background texture: blueprint grid lines, dimension lines, contour/topo lines in low-opacity gold on navy — reinforces "engineering," not generic corporate.

Real photography is primary; 3D is secondary/supporting. Use 3D specifically for: (a) hero concept scene, (b) pre-construction/tender visualizations, (c) BIM/clash-detection showcases, (d) explaining technical processes (cross-sections, phasing diagrams). Use real photos for: completed work, site progress, team, equipment, safety briefings.

Consistent, restrained motion — hover states and scroll-reveals should be subtle (150–250ms ease), not flashy; this is a trust-driven B2B sector, not a consumer product.

4. Public Site — Additions to the Original Structure

Keep the pages from the original prompt (Home, About, Services, Projects, Careers, Blog, Contact) and add:

Capability Statement page/download — single PDF covering licences, past performance summary, equipment fleet, key personnel, safety record — the document procurement teams actually request.

Health & Safety page — safety policy summary, LTI (lost-time incident) record, ISO 45001 details, PPE/site induction process. This is a major trust signal in construction and is currently missing entirely.

Equipment & Capacity page — fleet list (excavators, cranes, batching plants, etc.) and in-house technical capabilities (surveying, BIM, geotech) — signals the firm can actually self-deliver rather than subcontract everything.

Project detail pages must include a structured data block, not just a gallery:

Client · Location · Contract value tier · Duration · Contract type (design-build, EPC, etc.)

Engineering scope (span length / road km / floor count / capacity as relevant)

Challenge → Solution → Outcome (2–3 sentences each)

Real photo timeline (mobilisation → progress → handover) where available; 3D render only if still in design phase, clearly labeled

5. Homepage Section Order (revised, less templated)

Hero — 3D concept scene + tagline + dual CTA (unchanged, this part works)

Credentials strip immediately under hero — NCA/ISO/EPRA badges with certificate numbers, not just logos (move trust signals up, don't bury them near the footer)

Services — keep, but link each to a services page with technical scope detail, not just a one-line description

Featured case study (single, large, asymmetric layout) — one flagship project told in depth with real photos and hard numbers, rather than a 3-card carousel of thin summaries

Fixed, real stat bar (see fix #1)

Secondary projects grid (the carousel can live here instead)

Testimonials — keep, attribute with full title/organization as already done (this part is good)

Safety & compliance section — new, with the H&S data from Section 4

CTA banner + footer

6. Admin Dashboard

Unchanged from the original prompt (Section 5: Project Management, CMS, Leads, Careers, HR, Finance, Media Library, Settings) — that structure is sound. Add:

Document/case-study builder: structured form matching the project-detail data block in Section 4, so non-technical staff can populate contract value, scope, and challenge/solution/outcome fields without touching code.

Real vs. render tagging on every media upload — admin must tag each asset as "Photo" or "3D Render" so the frontend can label it automatically and never mix them silently.

Stat bar editor with safe defaults — numeric fields with required values and no "0" fallback state, to prevent the bug seen in the draft.

7. Technical Requirements (unchanged)

React/Next.js + TypeScript, Tailwind themed to the palette above, React Three Fiber/Spline for 3D (lazy-loaded, static fallback), REST/GraphQL API, PostgreSQL, JWT role-based auth, S3-compatible storage, WCAG AA contrast, SEO structured data.

8. Deliverable

Wireframes reflecting the revised, less-templated section order → component library → coded public site with real/render-labeled media system → admin dashboard including the case-study and media-tagging tools above → deployment-ready build.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://construct-facts.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fcb11295-4da0-4910-bb36-4a4c44fb8b6a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
