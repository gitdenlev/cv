import { BarChart3, Gauge, Users } from 'lucide-react'

const IMPACT_ITEMS = [
  {
    title: 'Product Delivery',
    summary: 'Turning requirements into shipped, usable features.',
    points: [
      'Break product requirements into realistic delivery milestones.',
      'Implement features with attention to UX details and edge cases.',
      'Support release readiness through testing and final validation.',
    ],
    icon: Gauge,
  },
  {
    title: 'Technical Execution',
    summary: 'Maintainable code quality for long-term team velocity.',
    points: [
      'Build component systems with clear structure and predictable behavior.',
      'Integrate APIs with robust data handling and error states.',
      'Keep code reviewable with practical naming and documentation.',
    ],
    icon: BarChart3,
  },
  {
    title: 'Team Collaboration',
    summary: 'Reliable collaboration with product, design, and engineering.',
    points: [
      'Communicate trade-offs early to avoid late delivery surprises.',
      'Align implementation decisions with product priorities.',
      'Adapt to scope changes while protecting implementation quality.',
    ],
    icon: Users,
  },
]

export default function Impact() {
  return (
    <section id="impact" className="section-wrap">
      <div className="container-xl">
        <div className="section-head" data-aos="fade-up">
          <h2 className="section-title">How I contribute in a product team role</h2>
          <p className="section-subtitle">
            I focus on predictable delivery, technical quality, and strong
            collaboration across design, product, and backend teams.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {IMPACT_ITEMS.map((item, index) => (
            <article key={item.title} className="panel card-hover p-6" data-aos="fade-up" data-aos-delay={index * 90}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[color:var(--border)] bg-[color:var(--bg-surface-soft)]">
                <item.icon size={18} style={{ color: 'var(--accent-primary)' }} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[color:var(--text-primary)]">{item.title}</h3>
              <p className="mb-4 text-sm text-[color:var(--text-secondary)]">{item.summary}</p>
              <ul className="space-y-2 text-sm text-[color:var(--text-secondary)]">
                {item.points.map(point => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[color:var(--accent-secondary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
