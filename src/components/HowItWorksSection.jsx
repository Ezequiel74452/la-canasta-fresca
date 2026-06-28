import useScrollReveal from '../hooks/useScrollReveal'

const STEPS = [
  {
    num: '1',
    icon: '🧺',
    title: 'Elegí',
    desc: 'Mirá nuestros productos de estación y elegí lo que más te guste.',
  },
  {
    num: '2',
    icon: '💬',
    title: 'Pedí',
    desc: 'Mandanos un WhatsApp con tu pedido y coordinamos la entrega.',
  },
  {
    num: '3',
    icon: '📦',
    title: 'Recibí',
    desc: 'Te llevamos todo fresco a la puerta de tu casa. Sin esperas ni filas.',
  },
]

export default function HowItWorksSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <h2 className="font-display text-3xl sm:text-4xl text-text">
            ¿Cómo funciona?
          </h2>
          <p className="mt-3 text-lg text-text-secondary">
            En tres pasos simples tenés tu mesa llena de frescura.
          </p>
        </div>

        {/* Steps */}
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-center gap-8 md:gap-0">
          {STEPS.map((step, i) => {
            const stagger = `stagger-${Math.min(i + 1, 6)}`

            return (
              <div key={step.num} className="flex-1 w-full md:w-auto relative flex flex-col md:flex-row items-center">
                {/* Step card */}
                <div
                  className={`flex flex-col items-center text-center gap-3 px-6 md:px-8 animate-bounce-in ${stagger} ${
                    visible ? '' : 'opacity-0'
                  }`}
                >
                  {/* Number circle */}
                  <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-display text-xl font-bold shadow-md">
                    {step.num}
                  </div>

                  <span className="text-4xl" aria-hidden="true">{step.icon}</span>
                  <h3 className="font-display text-xl text-text">{step.title}</h3>
                  <p className="text-text-secondary text-sm max-w-[200px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Dashed connector (between steps, not after last) */}
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block flex-1 h-0.5 mx-4 relative">
                    <div
                      className={`absolute inset-0 border-t-2 border-dashed border-primary-light animate-fade-in stagger-${Math.min(i + 2, 6)} ${
                        visible ? '' : 'opacity-0'
                      }`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
