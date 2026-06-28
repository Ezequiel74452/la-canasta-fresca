export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] md:min-h-[85vh] bg-gradient-to-br from-surface via-primary-soft to-secondary-soft flex items-center overflow-hidden pt-16 lg:pt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left column — text */}
          <div className="flex flex-col gap-6 animate-fade-in-up">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.1] text-text">
              La fruta más{' '}
              <span className="text-primary">fresca</span>
              {' '}del barrio, directo a tu mesa
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-lg">
              Todos los días seleccionamos lo mejor de la estación para vos.
              Frescura, calidad y el cariño de siempre, desde el productor a tu mesa.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://wa.me/5411XXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-hover text-white px-7 py-3.5 rounded-full font-bold text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all min-h-[48px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Pedí por WhatsApp →
              </a>
              <a
                href="#productos"
                className="inline-flex items-center border-2 border-primary text-primary px-7 py-3.5 rounded-full font-bold text-base hover:bg-primary-soft transition-all min-h-[48px] focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                Ver productos
              </a>
            </div>
          </div>

          {/* Right column — decorative fruit emoji grid */}
          <div className="relative hidden md:block min-h-[400px] lg:min-h-[480px] animate-bounce-in">
            {/* Central large */}
            <span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl lg:text-9xl drop-shadow-xl animate-bounce-in stagger-2"
              aria-hidden="true"
            >
              🧺
            </span>

            {/* Floating fruits */}
            <span
              className="absolute top-4 left-8 text-6xl lg:text-7xl -rotate-12 drop-shadow-lg animate-bounce-in stagger-3"
              aria-hidden="true"
            >
              🍊
            </span>
            <span
              className="absolute top-8 right-12 text-5xl lg:text-6xl rotate-6 drop-shadow-lg animate-bounce-in stagger-4"
              aria-hidden="true"
            >
              🍅
            </span>
            <span
              className="absolute bottom-16 left-16 text-6xl lg:text-7xl -rotate-6 drop-shadow-lg animate-bounce-in stagger-3"
              aria-hidden="true"
            >
              🥬
            </span>
            <span
              className="absolute bottom-8 right-16 text-5xl lg:text-6xl rotate-12 drop-shadow-lg animate-bounce-in stagger-5"
              aria-hidden="true"
            >
              🍋
            </span>
            <span
              className="absolute top-1/3 right-6 text-5xl lg:text-6xl -rotate-3 drop-shadow-lg animate-bounce-in stagger-6"
              aria-hidden="true"
            >
              🍑
            </span>
            <span
              className="absolute bottom-1/3 left-4 text-4xl lg:text-5xl rotate-20 drop-shadow-lg animate-bounce-in stagger-4"
              aria-hidden="true"
            >
              🥕
            </span>
            <span
              className="absolute top-1/2 -right-2 text-5xl lg:text-6xl -rotate-15 drop-shadow-lg animate-bounce-in stagger-5"
              aria-hidden="true"
            >
              🫑
            </span>
          </div>

          {/* Mobile decorative row */}
          <div className="flex md:hidden justify-center gap-3 text-4xl animate-fade-in-up stagger-4">
            <span>🍊</span>
            <span>🍅</span>
            <span>🥬</span>
            <span>🍋</span>
            <span>🍑</span>
          </div>
        </div>
      </div>
    </section>
  )
}
