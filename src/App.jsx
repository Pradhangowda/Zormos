import { MotionConfig } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import ProblemSolution from './components/ProblemSolution'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Lifestyle from './components/Lifestyle'
import Specs from './components/Specs'
import Purchase from './components/Purchase'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import ScrollProgress from './components/ui/ScrollProgress'
import Toast from './components/ui/Toast'

export default function App() {
  return (
    <CartProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:font-bold focus:text-ink focus:shadow-xl"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Header />

        <main id="main">
          <Hero />
          <Marquee />
          <ProblemSolution />
          <Features />
          <Showcase />
          <Lifestyle />
          <Specs />
          <Purchase />
          <FAQ />
        </main>

        <Footer />
        <CartDrawer />
        <Toast />
      </MotionConfig>
    </CartProvider>
  )
}
