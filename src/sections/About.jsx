import React from 'react'
import { motion } from 'framer-motion'
import { Award, Sparkles, Heart, ShieldCheck } from 'lucide-react'

export default function About() {
  const highlights = [
    {
      icon: <Award className="h-6 w-6 text-rose-mauve" />,
      title: 'Certified Makeup Artists',
      description: 'Trained and certified in advanced makeup methodologies, ensuring professional artistry.',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-rose-mauve" />,
      title: 'Premium Products Only',
      description: 'We exclusively use premium luxury brands such as MAC, Kryolan, NARS, Huda Beauty, and Estée Lauder.',
    },
    {
      icon: <Heart className="h-6 w-6 text-rose-mauve" />,
      title: 'Bridal & Special Occasions',
      description: 'Specialized in exquisite bridal, pre-wedding, and engagement makeovers tailored to your outfit.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-rose-mauve" />,
      title: 'Hygienic & Premium Studio',
      description: 'Strict cleanliness standards, sanitized tools, and a comforting luxury salon environment.',
    },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 60, damping: 15 },
    },
  }

  return (
    <section id="about" className="py-20 bg-blush overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 50 }}
            className="relative"
          >
            {/* Decorative Gold & Rose Frames */}
            <div className="absolute -top-4 -left-4 w-72 h-72 border border-rose-gold/60 rounded-lg pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-72 h-72 border border-rose-mauve/40 rounded-lg pointer-events-none" />
            
            {/* The Main Image */}
            <div className="relative z-10 overflow-hidden rounded-lg shadow-xl border border-rose-gold/20 aspect-[4/5] sm:aspect-square lg:aspect-[4/5] hover-gold-glow">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop"
                alt="Chhavi Makeover Premium Makeup Studio Interior"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              {/* Soft overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-plum-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            {/* Float badge */}
            <div className="absolute bottom-6 left-6 z-20 bg-white/95 backdrop-blur-sm border border-rose-gold/40 px-6 py-4 rounded-lg shadow-lg max-w-[220px]">
              <p className="font-heading text-3xl font-bold text-deep-berry">8+ Years</p>
              <p className="font-body text-xs font-semibold text-plum-black uppercase tracking-wider mt-0.5">Of Aesthetic Magic</p>
            </div>
          </motion.div>

          {/* Right Column: Text & Highlight list */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {/* Section Tagline */}
            <div className="space-y-3">
              <motion.span 
                variants={fadeUpVariants}
                className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block"
              >
                Our Beautiful Journey
              </motion.span>
              <motion.h2 
                variants={fadeUpVariants}
                className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black"
              >
                Revealing Your True Radiance
              </motion.h2>
              <motion.div 
                variants={fadeUpVariants}
                className="w-24 h-1 bg-rose-gold rounded-full"
              />
            </div>

            {/* Brand Story Description */}
            <motion.div 
              variants={fadeUpVariants}
              className="space-y-4 font-body text-plum-black/85 text-sm sm:text-base leading-relaxed"
            >
              <p>
                Welcome to <strong>Chhavi Makeover</strong>, spearheaded by the renowned beauty artist <strong>Madhu Raghav</strong>. Nestled near KD Farmhouse in Jhamka, we have built a reputation as the premier beauty parlour for women who appreciate elegance and sophisticated charm.
              </p>
              <p>
                Our philosophy is simple: we believe beauty is an art, and every face is a blank canvas waiting for its masterpiece. We blend expert techniques, artistic precision, and the finest cosmetics to celebrate and elevate your natural features. Whether it’s your wedding day, a festive celebration, or a relaxing hydra facial, we make sure you step out looking and feeling like a queen.
              </p>
            </motion.div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  variants={fadeUpVariants}
                  className="flex space-x-3 items-start group"
                >
                  <div className="p-2 bg-white rounded-lg border border-rose-gold/30 group-hover:bg-rose-mauve/10 transition-colors duration-300">
                    {h.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-heading text-lg font-semibold text-plum-black group-hover:text-rose-mauve transition-colors duration-300">
                      {h.title}
                    </h4>
                    <p className="font-body text-xs text-plum-black/75 leading-relaxed">
                      {h.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Redirect Button */}
            <motion.div variants={fadeUpVariants} className="pt-2">
              <a
                href="#contact"
                className="inline-block bg-transparent hover:bg-rose-mauve border-2 border-rose-mauve text-rose-mauve hover:text-white px-7 py-3 rounded-full font-body text-sm font-bold tracking-wider transition-all duration-300 active:scale-95 shadow-sm"
              >
                Read More About Us
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
