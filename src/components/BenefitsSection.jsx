import useScrollReveal from '../hooks/useScrollReveal'

const BENEFITS = [
  {
    icon: '🍃',
    title: 'Frescura garantizada',
    desc: 'Seleccionamos cada pieza a mano. Si no está en su punto justo, no llega a tu mesa.',
  },
  {
    icon: '🤝',
    title: 'Sin intermediarios',
    desc: 'Compramos directo al productor. Mejor precio, mejor calidad, sin vueltas.',
  },
  {
    icon: '❤️',
    title: 'Trato de barrio',
    desc: 'Te atendemos con el cariño de siempre. Tu pedido se prepara como si fuera para nuestra familia.',
  },
]

export default function BenefitsSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="py-20 md:py-28 bg-surface-elevated">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            visible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            {BENEFITS.map((benefit, i) => {
              const stagger = `stagger-${Math.min(i + 1, 6)}`
              return (
                <article
                  key={benefit.title}
                  className={`flex flex-col items-center text-center gap-4 animate-fade-in-up ${stagger}`}
                >
                  <span className="text-5xl" aria-hidden="true">{benefit.icon}</span>
                  <h3 className="font-display text-xl text-text">
                    {benefit.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed max-w-xs">
                    {benefit.desc}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
