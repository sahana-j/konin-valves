import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Products from './components/Products'
import Industries from './components/Industries'
import WhyKonin from './components/WhyKonin'
import Manufacturing from './components/Manufacturing'
import Quality from './components/Quality'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <Products />
      <Industries />
      <WhyKonin />
      <Manufacturing />
      <Quality />
      <CTABanner />
      <Footer />
    </div>
  )
}
