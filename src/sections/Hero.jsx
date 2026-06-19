import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Phone } from 'lucide-react'

export default function Hero() {
  // Generate random particles for the floating glitter background
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 6 + 4}px`,
    delay: `${Math.random() * 8}s`,
    duration: `${Math.random() * 8 + 8}s`,
  }))

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  }

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1920&auto=format&fit=crop')`,
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Premium Blush to Rose-Mauve / Rose-Gold Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-plum-black/90 via-rose-mauve/70 to-rose-gold/45 z-10" />

      {/* Glitter / Sparkles Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-15">
        {particles.map((p) => (
          <div
            key={p.id}
            className="sparkle-particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 mt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 sm:space-y-8"
        >
          {/* Accent Script Tagline */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center space-x-2 text-rose-gold text-2xl sm:text-3xl lg:text-4xl font-accent"
          >
            <Sparkles className="h-5 w-5 text-rose-gold animate-pulse mr-1" />
            <span>Welcome to Chhavi Makeover</span>
            <Sparkles className="h-5 w-5 text-rose-gold animate-pulse ml-1" />
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-wide text-blush drop-shadow-lg"
          >
            Where Every Reflection <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-gold via-blush to-rose-gold animate-shimmer">
              Becomes a Masterpiece
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl font-light text-blush/90 leading-relaxed font-body"
          >
            Experience premium bridal makeup, high-definition cosmetic artistry, hydra facials, and luxury haircare tailored exclusively for your most memorable moments.
          </motion.p>

          {/* CTA Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4"
          >
            {/* Book Now Button */}
            <a
              href="tel:8445160606"
              className="w-full sm:w-auto relative overflow-hidden group flex items-center justify-center space-x-3 bg-deep-berry hover:bg-rose-mauve text-white px-8 py-4 rounded-full font-body text-base font-bold tracking-wider transition-all duration-300 shadow-xl hover:shadow-rose-glow hover:scale-105 active:scale-95"
            >
              <Phone className="h-5 w-5 text-rose-gold" />
              <span>Book Appointment</span>
              <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-30 group-hover:animate-[shimmer-sweep_1s_ease-in-out_infinite]" />
            </a>

            {/* Explore Services Button */}
            <a
              href="#services"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-transparent hover:bg-white/10 text-white px-8 py-4 rounded-full border border-rose-gold/60 hover:border-white font-body text-base font-semibold tracking-wider transition-all duration-300 backdrop-blur-sm"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Elegant Curved Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-blush fill-current">
          <path d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  )
}
