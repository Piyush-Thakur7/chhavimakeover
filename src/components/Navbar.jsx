import React, { useState, useEffect } from 'react'
import { Menu, X, Phone, Heart } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-blush/90 backdrop-blur-md py-2.5 shadow-md border-b border-rose-gold/30' 
        : 'bg-transparent py-4 text-plum-black'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand Lockup */}
          <a href="#home" className="flex items-center space-x-2 group">
            <Heart className="hidden sm:block h-6 w-6 text-rose-mauve animate-pulse" />
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-3xl font-semibold tracking-wide text-plum-black group-hover:text-rose-mauve transition-colors duration-300 relative whitespace-nowrap">
                Chhavi Makeover
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose-gold transition-all duration-300 group-hover:w-full"></span>
              </span>
              <span className="text-[10px] tracking-widest text-rose-gold font-medium -mt-1 uppercase whitespace-nowrap">
                Bridal & Beauty Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-body text-sm font-semibold text-plum-black hover:text-rose-mauve transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-rose-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Buttons (Call/Book + Mobile Menu) */}
          <div className="flex items-center space-x-4">
            {/* Call Now / Book Button */}
            <a
              href="tel:8445160606"
              className="relative overflow-hidden group flex items-center space-x-2 bg-deep-berry hover:bg-rose-mauve text-white px-5 py-2.5 rounded-full font-body text-sm font-bold tracking-wide transition-all duration-300 shadow-md hover:shadow-rose-glow hover:scale-105 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              <span>Book Now</span>
              {/* Shimmer sweep effect on button hover */}
              <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-40 group-hover:animate-[shimmer-sweep_1s_ease-in-out_infinite]" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-plum-black hover:text-rose-mauve transition-colors duration-300 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-plum-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer Content */}
      <div className={`fixed top-0 right-0 h-full w-72 bg-blush text-plum-black z-50 shadow-2xl border-l border-rose-gold/30 transform transition-transform duration-300 ease-in-out md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center px-6 py-5 border-b border-rose-gold/20">
          <div className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-rose-mauve" />
            <span className="font-heading font-semibold text-lg text-plum-black">Chhavi Makeover</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 text-plum-black hover:text-rose-mauve transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-col px-6 py-8 space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-body text-base font-semibold text-plum-black hover:text-rose-mauve transition-colors py-2 border-b border-rose-gold/10"
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:8445160606"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center space-x-2 bg-deep-berry hover:bg-rose-mauve text-white px-5 py-3 rounded-full font-body text-sm font-bold tracking-wide shadow-md shadow-rose-glow"
          >
            <Phone className="h-4 w-4" />
            <span>Call: 8445160606</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
