export default function Principles() {
  const principles = [
    {
      quote: "Code is cheap. Solving the right problem is invaluable.",
      desc: "I focus on business impact over implementation details. The best code is the code you didn't have to write because you understood the real needs."
    },
    {
      quote: "Simplicity is the ultimate sophistication.",
      desc: "Whether it's UI design or system architecture, I strive to remove the unnecessary so that the essential may speak."
    },
    {
      quote: "Perfect is the enemy of shipped.",
      desc: "I favor quick iterations, gathering real user feedback, and constant improvement over endless cycles of unreleased perfection."
    },
    {
      quote: "Design for the user, architect for the developer.",
      desc: "A great product must be beautiful and intuitive on the outside, yet clean and maintainable on the inside."
    }
  ]

  return (
    <section id="principles" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="mb-12" data-aos="fade-up">
         
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Principles I stand by
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((p, idx) => (
            <div
              key={idx}
              className="glass p-8 rounded-2xl flex flex-col justify-between group h-full"
              data-aos="fade-up"
              data-aos-delay={idx * 80}
            >
              <div>
                <svg className="w-8 h-8 mb-6 opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--accent-blue)' }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <h3 className="text-xl font-medium text-white mb-4 leading-snug">
                  "{p.quote}"
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
