import React from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/Hero-section'
import { FeaturesSection } from './components/Features'
import { CtaSection } from './components/Cta'
import { Footer } from './components/Footer'

function App() {

  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <CtaSection />
      <Footer />
      </div>
  )
}

export default App
