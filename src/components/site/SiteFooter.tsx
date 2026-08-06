import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/hasey-logo.png.asset.json";
import { company, supportUnits, verticals } from "@/lib/site-data";
import { socials } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">About Us</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/65">
            {[
              ["/about", "Company Overview"],
              ["/about/vision", "Vision, Mission & Values"],
              ["/about/history", "Our History"],
              ["/about/leadership", "Leadership Team"],
              ["/about/board", "Board of Directors"],
              ["/about/publications", "Publications"],
              ["/investors", "Investor Relations"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to as string} className="transition-colors hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Business Verticals</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/65">
            {verticals.map((v) => (
              <li key={v.slug}>
                <Link to={`/verticals/${v.slug}`} className="transition-colors hover:text-accent">
                  {v.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/projects" className="transition-colors hover:text-accent">
                Projects & Portfolio
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Support Units</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-primary-foreground/65">
            {supportUnits.map((u) => (
              <li key={u.name}>
                <Link to="/support-units" className="transition-colors hover:text-accent">
                  {u.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/icv" className="transition-colors hover:text-accent">
                In-Country Value
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">Get in Touch</h3>
          <address className="mt-5 space-y-2 text-sm not-italic leading-6 text-primary-foreground/65">
            <p>{company.address}</p>
            <p>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                {company.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${company.email}`} className="hover:text-accent">
                {company.email}
              </a>
            </p>
          </address>
          <div className="mt-5 flex items-center gap-4">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="text-primary-foreground/60 transition-colors hover:text-accent"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="section-shell flex flex-col items-start justify-between gap-4 border-t border-primary-foreground/10 py-7 md:flex-row md:items-center">
        <img src={logoAsset.url} alt="HASEY Engineering & Construction" className="h-12 w-auto" />
        <p className="text-[11px] text-primary-foreground/40">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
