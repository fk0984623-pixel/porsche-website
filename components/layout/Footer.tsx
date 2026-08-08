import Logo from "@/components/layout/Logo";
import { navItems, site } from "@/lib/site";

/**
 * Minimal luxury footer.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-ink/40">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div className="flex flex-col items-start gap-6">
            <Logo />
            <p className="max-w-sm text-sm leading-relaxed text-mist">
              {site.description}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="section-label mb-6">Explore</h3>
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.section}>
                  <a
                    href={item.href}
                    className="text-sm text-mist transition-colors duration-300 hover:text-champagne"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier */}
          <div>
            <h3 className="section-label mb-6">Atelier</h3>
            <address className="flex flex-col gap-3 text-sm not-italic text-mist">
              <span>Porsche Museum</span>
              <span>Porscheplatz 1, 70435 Stuttgart</span>
              <a href="mailto:concierge@porsche.example.com" className="transition-colors duration-300 hover:text-champagne">
                concierge@porsche.example.com
              </a>
              <a href="tel:+497119110" className="transition-colors duration-300 hover:text-champagne">
                +49 711 911 0
              </a>
            </address>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.26em] text-ash">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.26em] text-ash">
            Soul. Naturally.
          </p>
        </div>
      </div>
    </footer>
  );
}