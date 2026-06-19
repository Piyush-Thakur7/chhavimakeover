import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Calendar } from 'lucide-react'

export default function Services({ onSelectService }) {
  const servicesList = [
    {
      id: 'bridal-makeup',
      name: 'Bridal Makeup',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
      description: 'Exquisite signature bridal makeovers (HD, Airbrush, or Traditional) customized to your outfit, jewelry, and theme.',
      price: '₹11,999',
    },
    {
      id: 'party-makeup',
      name: 'Party Makeup',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop',
      description: 'Elegant makeup styling for bridesmaids, party guests, festivals, and family celebrations with a flawless glowing finish.',
      price: '₹2,499',
    },
    {
      id: 'hydra-facial',
      name: 'Skincare & Hydra Facials',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop',
      description: 'Premium hydra-dermabrasion facial treatment for deep exfoliation, vacuum extraction, hydration, and an instant glass-skin glow.',
      price: '₹1,999',
    },
    {
      id: 'hair-styling',
      name: 'Professional Hair Styling',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop',
      description: 'Bridal buns, Hollywood waves, intricate braids, blowouts, and custom hair settings to complement your look.',
      price: '₹999',
    },
    {
      id: 'bridal-mehendi',
      name: 'Bridal Mehendi',
      image: 'https://images.unsplash.com/photo-1605697040924-850d9a6b73de?q=80&w=600&auto=format&fit=crop',
      description: 'Stunning organic henna application featuring intricate traditional Marwari designs, Arabic motifs, and bridal portraits.',
      price: '₹1,499',
    },
    {
      id: 'saree-draping',
      name: 'Saree & Dupatta Draping',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
      description: 'Precision pleating and secure styling for Sarees, Lehenga dupattas, and heavy bridal chunris.',
      price: '₹499',
    },
    {
      id: 'grooming-waxing',
      name: 'Threading & Waxing',
      image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop',
      description: 'Precise eyebrow threading, upper lip detailing, and gentle organic waxing treatments for smooth, radiant skin.',
      price: '₹99',
    },
    {
      id: 'nail-art',
      name: 'Nail Extension & Artistry',
      image: 'https://images.unsplash.com/photo-1604654894610-df4906b197ae?q=80&w=600&auto=format&fit=crop',
      description: 'Gel overlay, acrylic extensions, chrome finishes, and customized hand-painted nail designs matching your bridal theme.',
      price: '₹799',
    },
  ]

  const handleBookService = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName)
    }
    // Smooth scroll to contact
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="py-20 bg-blush/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block">
            Our Exquisite Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black">
            Indulge in Pure Elegance
          </h2>
          <div className="w-24 h-1 bg-rose-gold mx-auto rounded-full" />
          <p className="font-body text-sm sm:text-base text-plum-black/85 leading-relaxed pt-2">
            Explore our curated menu of beauty and makeup services. We use global premium brands to ensure your makeover is nothing short of perfection.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index % 4 * 0.1 }}
              className="bg-white rounded-xl overflow-hidden border border-rose-gold/20 flex flex-col justify-between hover-gold-glow group"
            >
              {/* Image Container with Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.name} service`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Starting Price Badge */}
                <div className="absolute top-4 right-4 bg-deep-berry text-white px-3 py-1 rounded-full text-xs font-bold font-body shadow-md border border-rose-gold/30">
                  Starts at {service.price}
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="h-4.5 w-4.5 text-rose-mauve shrink-0" />
                    <h3 className="font-heading text-xl font-bold text-plum-black group-hover:text-rose-mauve transition-colors duration-300">
                      {service.name}
                    </h3>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-plum-black/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => handleBookService(service.name)}
                  className="w-full relative overflow-hidden flex items-center justify-center space-x-2 bg-blush border border-rose-gold/60 text-rose-mauve hover:text-white hover:bg-deep-berry hover:border-deep-berry py-2.5 rounded-lg font-body text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-sm"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Appointment</span>
                  {/* Sweep effect on hover */}
                  <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-30 group-hover:animate-[shimmer-sweep_1s_ease-in-out_infinite]" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom package alert */}
        <div className="mt-16 bg-white border border-rose-gold/40 rounded-xl p-8 max-w-4xl mx-auto shadow-md text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="font-heading text-2xl font-bold text-plum-black flex items-center justify-center sm:justify-start">
              <Sparkles className="h-5 w-5 text-rose-mauve mr-2 animate-bounce" />
              Looking for a Customized Bridal Package?
            </h4>
            <p className="font-body text-xs sm:text-sm text-plum-black/85">
              We design specialized packages incorporating pre-bridal skin prep, multi-day makeup (Haldi, Mehendi, Wedding, Reception), hair extensions, and saree draping.
            </p>
          </div>
          <a
            href="tel:8445160606"
            className="shrink-0 bg-deep-berry hover:bg-rose-mauve text-white px-6 py-3.5 rounded-full font-body text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
          >
            Call Madhu Raghav
          </a>
        </div>

      </div>
    </section>
  )
}
