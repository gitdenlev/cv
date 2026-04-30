const HERO_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/gitdenlev",
    className: "brand-chip brand-chip-github",
  },
  {
    label: "Email",
    href: "mailto:levchenkoden02@gmail.com",
    className: "brand-chip brand-chip-email",
  },
  {
    label: "Telegram",
    href: "https://t.me/denyalove",
    className: "brand-chip brand-chip-telegram",
  },
  {
    label: "Download PDF",
    href: "/Denys_Levchenko_CV.pdf",
    className: "brand-chip brand-chip-pdf",
  },
];

export default function Hero() {
  return (
    <section id="hero" className="relative px-6 pb-20 pt-36 sm:pt-40">
      <div className="container-xl grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div data-aos="fade-up">
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-[color:var(--text-primary)] sm:text-5xl lg:text-6xl">
            Denys Levchenko
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[color:var(--text-secondary)] sm:text-lg">
            6 months of commercial experience, 4 years in programming, and
            hands-on work with React, Next.js, Vue, and NestJS. I build product
            interfaces, connect them to APIs, and keep the codebase clean and
            reusable.
          </p>

          <div className="mt-8">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 text-sm"
            >
              View Projects
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {HERO_LINKS.map((link) => {
              if (!link.href) {
                return (
                  <span
                    key={link.label}
                    className={`${link.className} opacity-70`}
                  >
                    <span>{link.label}</span>
                  </span>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={link.className}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <aside
          className="panel p-6 sm:p-7"
          data-aos="fade-up"
          data-aos-delay="90"
        >
          <div className="space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[color:var(--text-primary)]">
                Commercial Experience
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[color:var(--text-secondary)]">
                Worked with ADRA Ukraine and Mithril Development on frontend
                tasks connected to REST APIs and adjacent backend work.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[color:var(--text-primary)]">
                Core Strength
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[color:var(--text-secondary)]">
                Clean UI implementation, reusable components, responsive
                layouts, and solid frontend architecture.
              </p>
            </div>

            <div>
              <h2 className="text-base font-semibold text-[color:var(--text-primary)]">
                Open To Work
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[color:var(--text-secondary)]">
                Available for frontend roles with product teams and modern web
                applications.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
