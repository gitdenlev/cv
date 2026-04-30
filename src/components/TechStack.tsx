const STACKS = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'Nuxt.js', 'TailwindCSS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Supabase', 'PrismaORM', 'TypeORM', 'REST API'],
  },
  {
    label: 'Architecture & Tooling',
    items: [
      'Microservices Architecture',
      'TCP Communication',
      'Docker',
      'TanStack Query',
      'Caching',
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
    ],
  },
]

export default function TechStack() {
  return (
    <section id="stack" className="section-wrap">
      <div className="container-xl">
        <div className="section-head" data-aos="fade-up">
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">
            Technologies I use most confidently in frontend work and adjacent
            backend tasks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {STACKS.map((group, index) => (
            <article key={group.label} className="panel card-hover p-6" data-aos="fade-up" data-aos-delay={index * 80}>
              <h3 className="text-lg font-semibold text-[color:var(--text-primary)]">{group.label}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
