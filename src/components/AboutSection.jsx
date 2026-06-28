import useScrollReveal from '../hooks/useScrollReveal'

export default function AboutSection() {
  const [leftRef, leftVisible] = useScrollReveal()
  const [rightRef, rightVisible] = useScrollReveal()

  return (
    <section
      id="nosotros"
      className="scroll-mt-20 py-20 md:py-28 bg-surface"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-10 lg:gap-16 items-center">
          {/* Image placeholder — 60% on desktop (3/5 cols) */}
          <div
            ref={leftRef}
            className="md:col-span-3"
          >
            <div
              className={`aspect-[4/3] rounded-lg shadow-lg bg-gradient-to-br from-secondary-light via-secondary-soft to-primary-soft flex items-center justify-center transition-all duration-700 ${
                leftVisible ? 'animate-fade-in-up' : 'opacity-0 translate-x-[-30px]'
              }`}
            >
              <div className="text-center">
                <span className="text-8xl block mb-2">🧺</span>
                <p className="text-text-secondary font-body text-sm">La Canasta Fresca</p>
              </div>
            </div>
          </div>

          {/* Text — 40% on desktop (2/5 cols) */}
          <div
            ref={rightRef}
            className="md:col-span-2"
          >
            <div
              className={`flex flex-col gap-5 transition-all duration-700 ${
                rightVisible ? 'animate-fade-in-up' : 'opacity-0 translate-x-[30px]'
              }`}
            >
              <h2 className="font-display text-3xl sm:text-4xl text-text">
                Somos La Canasta Fresca
              </h2>

              <p className="text-text-secondary leading-relaxed">
                Somos una verdulería de barrio con más de 15 años llevando lo mejor
                de la estación a la mesa de las familias. Trabajamos todos los días
                con productores locales para garantizar frescura y calidad en cada
                entrega.
              </p>

              <p className="text-text-secondary leading-relaxed">
                Acá no hay intermediarios ni vueltas. Seleccionamos cada fruta y
                verdura a mano, con el mismo cuidado con el que nos gustaría que
                elijan para nuestra propia casa.
              </p>

              <ul className="flex flex-col gap-3 mt-2">
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold text-lg mt-0.5">✓</span>
                  <span className="text-text">Directo del productor a tu mesa, sin intermediarios</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold text-lg mt-0.5">✓</span>
                  <span className="text-text">Seleccionamos cada pieza a mano con paciencia y cariño</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold text-lg mt-0.5">✓</span>
                  <span className="text-text">Trato justo y precio honesto, como en el barrio de siempre</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
