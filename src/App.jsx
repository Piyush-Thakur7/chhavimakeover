import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Stats from './sections/Stats'
import Services from './sections/Services'
import Gallery from './sections/Gallery'
import Reviews from './sections/Reviews'
import InstagramFeed from './sections/Instagram'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [selectedService, setSelectedService] = useState('')

  return (
    <div className="relative min-h-screen bg-blush text-plum-black selection:bg-rose-mauve selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main>
        <Hero />
        <About />
        <Stats />
        <Services onSelectService={setSelectedService} />
        <Gallery />
        <Reviews />
        <InstagramFeed />
        <Contact selectedService={selectedService} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}
