import React from 'react'
import { Heart, Phone, MapPin, Mail, ChevronRight } from 'lucide-react'

const Instagram = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="bg-plum-black text-blush pt-16 pb-8 border-t border-rose-gold/20 relative overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(181,102,122,0.1),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center space-x-2 group w-max">
              <Heart className="h-6 w-6 text-rose-mauve animate-pulse" />
              <div className="flex flex-col">
                <span className="font-heading text-2xl sm:text-3xl font-semibold tracking-wide text-white group-hover:text-rose-gold transition-colors duration-300">
                  Chhavi Makeover
                </span>
                <span className="text-[10px] tracking-widest text-rose-gold font-semibold uppercase -mt-1">
                  Bridal & Beauty Studio
                </span>
              </div>
            </a>
            <p className="font-body text-xs sm:text-sm text-blush/75 leading-relaxed max-w-sm">
              "Where Every Reflection Becomes a Masterpiece" — Under the expert artistry of Madhu Raghav, we deliver elite bridal, skincare, and hairstyling makeovers near KD Farmhouse, Jhamka.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-white uppercase tracking-wider border-b border-rose-gold/20 pb-1.5 w-max">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-body text-xs sm:text-sm text-blush/80 hover:text-rose-gold transition-colors duration-300 flex items-center space-x-1.5 group"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-rose-mauve group-hover:translate-x-0.5 transition-transform" />
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details & Instagram Link */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-white uppercase tracking-wider border-b border-rose-gold/20 pb-1.5 w-max">
              Get in Touch
            </h4>
            <div className="space-y-3 font-body text-xs sm:text-sm text-blush/85">
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-rose-gold shrink-0 mt-0.5" />
                <span>Near KD Farmhouse, Pahasu Road, Jhamka</span>
              </div>
              <a
                href="tel:8445160606"
                className="flex items-center space-x-2.5 hover:text-rose-gold transition-colors"
              >
                <Phone className="h-4.5 w-4.5 text-rose-gold shrink-0" />
                <span>+91 8445160606</span>
              </a>
              
              {/* Instagram link icon */}
              <div className="pt-2">
                <a
                  href="https://instagram.com/chhavimakeover_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white/5 hover:bg-rose-mauve border border-white/10 hover:border-rose-mauve p-2.5 rounded-full text-blush hover:text-white transition-all duration-300"
                  aria-label="Instagram Page"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Designer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-center text-xs font-body text-blush/55 tracking-wider">
          <p>© 2026 Chhavi Makeover. All rights reserved.</p>
          <p>Designed with Passion & Elegance</p>
        </div>

      </div>
    </footer>
  )
}
