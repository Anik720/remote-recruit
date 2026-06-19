import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import GlobalReach from './components/sections/GlobalReach'
import FeeFree from './components/sections/FeeFree'
import ShowcaseTalents from './components/sections/ShowcaseTalents'
import ReadyCTA from './components/sections/ReadyCTA'
import FAQ from './components/sections/FAQ'
import Pricing from './components/sections/Pricing'
import ScrollToTop from './components/ui/ScrollToTop'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GlobalReach />
        <FeeFree />
        <ShowcaseTalents />
        <ReadyCTA />
        <FAQ />
        <Pricing />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
