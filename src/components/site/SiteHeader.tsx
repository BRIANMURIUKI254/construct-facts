import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Instagram, Linkedin, Menu, Twitter, X, Youtube } from "lucide-react";
import logoAsset from "@/assets/hasey-logo.png.asset.json";
import { verticals, supportUnits } from "@/lib/site-data";
import { useLanguage } from "./language";

const aboutLinks = [
  { label: { en: "Overview", sw: "Muhtasari" }, to: "/about" },
  { label: { en: "Vision, Mission & Values", sw: "Maono na Maadili" }, to: "/about/vision" },
  { label: { en: "Our History", sw: "Historia Yetu" }, to: "/about/history" },
  { label: { en: "Leadership Team", sw: "Uongozi" }, to: "/about/leadership" },
  { label: { en: "Board of Directors", sw: "Bodi ya Wakurugenzi" }, to: "/about/board" },
  { label: { en: "Publications / Reports", sw: "Machapisho" }, to: "/about/publications" },
];

export const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Twitter, label: "X", href: "https://x.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
];

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const closeAll = () => {
    setOpen(null);
    setMobile(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="hidden border-b border-primary-foreground/10 lg:block">
        <div className="section-shell flex h-9 items-center justify-end gap-5 text-[11px]">
          <div className="flex items-center gap-1 font-bold tracking-widest">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={lang === "en" ? "text-accent" : "text-primary-foreground/50 hover:text-primary-foreground"}
            >
              EN
            </button>
            <span className="text-primary-foreground/25">/</span>
            <button
              type="button"
              onClick={() => setLang("sw")}
              className={lang === "sw" ? "text-accent" : "text-primary-foreground/50 hover:text-primary-foreground"}
            >
              SW
            </button>
          </div>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="text-primary-foreground/60 transition-colors hover:text-accent"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="section-shell flex h-20 items-center justify-between">
        <Link to="/" aria-label="HASEY home" onClick={closeAll}>
          <img src={logoAsset.url} alt="HASEY Engineering & Construction" className="h-14 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpen(null)}>
          <NavItem to="/" label={t({ en: "Home", sw: "Nyumbani" })} />

          <div className="relative" onMouseEnter={() => setOpen("about")}>
            <NavTrigger label={t({ en: "About Us", sw: "Kutuhusu" })} active={open === "about"} />
            {open === "about" && (
              <div className="absolute left-0 top-full w-72 border-t-2 border-accent bg-secondary py-2 shadow-2xl">
                {aboutLinks.map((l) => (
                  <MegaLink key={l.to} to={l.to} onClick={closeAll}>
                    {t(l.label)}
                  </MegaLink>
                ))}
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={() => setOpen("verticals")}>
            <NavTrigger label={t({ en: "Business Verticals", sw: "Vitengo vya Biashara" })} active={open === "verticals"} />
            {open === "verticals" && (
              <div className="absolute left-1/2 top-full w-[46rem] -translate-x-1/2 border-t-2 border-accent bg-secondary p-7 shadow-2xl">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Delivery Units</p>
                    {verticals.map((v) => (
                      <MegaLink key={v.slug} to={`/verticals/${v.slug}`} onClick={closeAll}>
                        {v.name}
                      </MegaLink>
                    ))}
                  </div>
                  <div>
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Support Units</p>
                    {supportUnits.map((u) => (
                      <MegaLink key={u.name} to="/support-units" onClick={closeAll}>
                        {u.name}
                      </MegaLink>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavItem to="/projects" label={t({ en: "Projects", sw: "Miradi" })} />
          <NavItem to="/qhsse" label="QHSSE" />
          <NavItem to="/icv" label={t({ en: "In-Country Value", sw: "Thamani ya Nchi" })} />
          <NavItem to="/investors" label={t({ en: "Investors", sw: "Wawekezaji" })} />
          <NavItem to="/news" label={t({ en: "News", sw: "Habari" })} />
          <NavItem to="/careers" label={t({ en: "Careers", sw: "Kazi" })} />
          <NavItem to="/contact" label={t({ en: "Contact", sw: "Wasiliana" })} />
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobile(!mobile)}
          className="lg:hidden"
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>

      {mobile && (
        <nav className="max-h-[75vh] overflow-y-auto border-t border-primary-foreground/10 bg-secondary px-6 py-4 lg:hidden">
          <MobileLink to="/" onClick={closeAll}>{t({ en: "Home", sw: "Nyumbani" })}</MobileLink>
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">About Us</p>
          {aboutLinks.map((l) => (
            <MobileLink key={l.to} to={l.to} onClick={closeAll}>{t(l.label)}</MobileLink>
          ))}
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Delivery Units</p>
          {verticals.map((v) => (
            <MobileLink key={v.slug} to={`/verticals/${v.slug}`} onClick={closeAll}>{v.name}</MobileLink>
          ))}
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-accent">More</p>
          {[
            ["/support-units", "Support Units"],
            ["/projects", "Projects"],
            ["/qhsse", "QHSSE"],
            ["/icv", "In-Country Value"],
            ["/investors", "Investor Relations"],
            ["/news", "News & Media"],
            ["/careers", "Careers"],
            ["/vendors", "Become a Supplier"],
            ["/contact", "Contact Us"],
          ].map(([to, label]) => (
            <MobileLink key={to} to={to as string} onClick={closeAll}>{label}</MobileLink>
          ))}
          <div className="mt-5 flex items-center gap-2 text-xs font-bold">
            <button type="button" onClick={() => setLang("en")} className={lang === "en" ? "text-accent" : "text-primary-foreground/50"}>EN</button>
            <span className="text-primary-foreground/25">/</span>
            <button type="button" onClick={() => setLang("sw")} className={lang === "sw" ? "text-accent" : "text-primary-foreground/50"}>SW</button>
          </div>
        </nav>
      )}
    </header>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="relative px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary-foreground/85 transition-colors hover:text-accent after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100 data-[status=active]:text-accent data-[status=active]:after:scale-x-100"
    >
      {label}
    </Link>
  );
}

function NavTrigger({ label, active }: { label: string; active: boolean }) {
  return (
    <button
      type="button"
      className={`flex items-center gap-1 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
        active ? "text-accent" : "text-primary-foreground/85 hover:text-accent"
      }`}
    >
      {label}
      <ChevronDown size={13} />
    </button>
  );
}

function MegaLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block border-l-2 border-transparent px-4 py-2.5 text-sm text-secondary-foreground/80 transition-colors hover:border-accent hover:bg-primary hover:text-accent"
    >
      {children}
    </Link>
  );
}

function MobileLink({ to, children, onClick }: { to: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block border-b border-primary-foreground/10 py-3 text-sm font-semibold text-secondary-foreground"
    >
      {children}
    </Link>
  );
}
