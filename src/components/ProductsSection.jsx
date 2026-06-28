import useScrollReveal from '../hooks/useScrollReveal'
import ProductCard from './ProductCard'

const PRODUCTS = [
  { name: 'Naranjas', origin: 'Córdoba', emoji: '🍊', estacion: true },
  { name: 'Tomates', origin: 'Mendoza', emoji: '🍅', estacion: true },
  { name: 'Lechuga', origin: 'La Plata', emoji: '🥬', estacion: true },
  { name: 'Limones', origin: 'Tucumán', emoji: '🍋', estacion: true },
  { name: 'Manzanas', origin: 'Alto Valle', emoji: '🍎', estacion: false },
  { name: 'Zanahorias', origin: 'San Pedro', emoji: '🥕', estacion: false },
  { name: 'Espinaca', origin: 'Zárate', emoji: '🥬', estacion: true },
  { name: 'Batatas', origin: 'Pergamino', emoji: '🍠', estacion: false },
]

export default function ProductsSection() {
  const [ref, visible] = useScrollReveal()

  return (
    <section
      id="productos"
      className="scroll-mt-20 py-20 md:py-28 bg-surface-elevated"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <h2 className="font-display text-3xl sm:text-4xl text-text">
            Lo que está de estación
          </h2>
          <p className="mt-3 text-lg text-text-secondary max-w-lg mx-auto">
            Producto fresco, seleccionado a mano. Lo que la tierra da hoy.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.name} {...product} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
