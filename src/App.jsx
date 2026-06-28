import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductsSection from './components/ProductsSection'
import AboutSection from './components/AboutSection'
import BenefitsSection from './components/BenefitsSection'
import HowItWorksSection from './components/HowItWorksSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-surface font-body text-text">
      <Navbar />
      <main>
        <Hero />
        <ProductsSection />
        <AboutSection />
        <BenefitsSection />
        <HowItWorksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
