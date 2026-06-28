const gradientMap = {
  '🍊': 'from-orange-200 to-orange-100',
  '🍅': 'from-red-200 to-red-100',
  '🥬': 'from-green-200 to-green-100',
  '🍋': 'from-yellow-200 to-yellow-100',
  '🍎': 'from-red-300 to-red-200',
  '🥕': 'from-orange-300 to-orange-200',
  '🍠': 'from-amber-300 to-amber-200',
}

export default function ProductCard({ name, origin, emoji, estacion, index = 0 }) {
  const staggerClass = `stagger-${Math.min(index + 1, 6)}`

  return (
    <article
      className="group bg-surface-elevated rounded-xl shadow-sm p-6 flex flex-col gap-4
                 transition-all duration-300 ease-out
                 hover:shadow-lg hover:-translate-y-1 hover:border-primary-light border border-border-light
                 animate-fade-in-up ${staggerClass}"
    >
      {/* Image placeholder */}
      <div
        className={`relative aspect-[3/2] rounded-lg bg-gradient-to-br ${gradientMap[emoji] || 'from-surface-hover to-surface-warm'} flex items-center justify-center overflow-hidden`}
      >
        <span className="text-6xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          {emoji}
        </span>
      </div>

      {/* Badge */}
      {estacion && (
        <span className="self-start inline-flex items-center gap-1 bg-secondary-soft text-secondary text-xs font-semibold px-3 py-1 rounded-full">
          🍂 De estación
        </span>
      )}

      {/* Info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-bold text-text">{name}</h3>
        <p className="text-sm text-text-muted">Origen: {origin}</p>
      </div>

      {/* CTA */}
      <a
        href="#contacto"
        className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:text-primary-hover transition-colors mt-auto pt-2 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 rounded"
      >
        Consultar →
      </a>
    </article>
  )
}
