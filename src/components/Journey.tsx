const TIMELINE = [
  {
    period: '2022',
    title: 'Started Building Web Products',
    details:
      'Started with frontend fundamentals and quickly moved into practical project work with JavaScript and TypeScript.',
  },
  {
    period: '2022 - Present',
    title: 'Cybersecurity Degree + Continuous Engineering Practice',
    details:
      'Combined university learning with regular product development, focusing on architecture, reliability, and delivery discipline.',
  },
  {
    period: '2025',
    title: 'Frontend Internship (ADRA, HEALTH360)',
    details:
      'Contributed to production-ready interface work in a team environment with strong attention to responsiveness and accessibility.',
  },
  {
    period: '2026',
    title: 'Focused on Frontend Roles with Fullstack Growth Path',
    details:
      'Actively seeking team roles where I can deliver frontend features end-to-end while expanding backend ownership.',
  },
]

export default function Journey() {
  return (
    <section id="journey" className="section-wrap">
      <div className="container-xl">
        <div className="section-head" data-aos="fade-up">
          <h2 className="section-title">Path and experience relevant to team hiring</h2>
        </div>

        <div className="relative ml-1 border-l border-[color:var(--border)] pl-6">
          {TIMELINE.map((step, index) => (
            <article key={step.title} className="relative mb-7" data-aos="fade-up" data-aos-delay={index * 80}>
              <span className="absolute -left-[30px] top-1 h-3 w-3 rounded-full border border-[color:var(--border-strong)] bg-[color:var(--bg-surface)]" />
              <p className="text-xs text-[color:var(--text-tertiary)]">{step.period}</p>
              <h3 className="mt-2 text-lg font-semibold text-[color:var(--text-primary)]">{step.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[color:var(--text-secondary)]">{step.details}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
