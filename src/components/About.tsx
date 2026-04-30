const EXPERIENCE_POINTS = [
  '6 months of commercial experience and 4 years of programming practice',
  'Strong frontend background with React, Next.js, Vue.js, and Nuxt',
  'Practical fullstack work with NestJS, PostgreSQL, PrismaORM, and Docker',
]

export default function About() {
  return (
    <section id="about" className="section-wrap pt-8">
      <div className="container-xl grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-aos="fade-up">
          <h2 className="section-title">Experience</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[color:var(--text-secondary)]">
            I work mainly as a frontend developer with a strong interest in
            product interfaces, clean implementation, and reusable components.
            My strongest stack is React and Next.js, but I also have practical
            experience on the backend side when a project requires it.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[color:var(--text-secondary)]">
            Alongside development, I study cybersecurity, which has influenced
            the way I think about system structure, access control, and stable
            application behavior. I adapt quickly to new tools and stay steady
            in unfamiliar technical areas.
          </p>
        </div>

        <aside className="panel p-6" data-aos="fade-up" data-aos-delay="100">
          <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">Highlights</h3>
          <div className="mt-4 space-y-3">
            {EXPERIENCE_POINTS.map(item => (
              <ul key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[color:var(--text-secondary)]">
                <li>{item}</li>
              </ul>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-[color:var(--border)] bg-[color:var(--bg-surface-soft)] p-4">
            <p className="text-xs text-[color:var(--text-tertiary)]">Strengths</p>
            <p className="mt-1 text-sm text-[color:var(--text-secondary)]">Adaptability, stability, and calm work under new technical challenges</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
