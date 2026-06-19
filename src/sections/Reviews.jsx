import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviewsList = [
    {
      id: 1,
      name: 'Priyanshi Raghav',
      role: 'Bridal Client',
      rating: 5,
      comment: 'Madhu did my bridal makeup and it was absolutely stunning! I received endless compliments on my wedding day. The makeup was weightless, perfectly matched my red lehenga, and lasted all night without a single crease. Highly recommend Chhavi Makeover!',
    },
    {
      id: 2,
      name: 'Mansi Sharma',
      role: 'Party Makeup Client',
      rating: 5,
      comment: 'I booked Chhavi Makeover for my brother’s engagement. The party makeup was flawless and gave me a beautiful, natural-looking glow. The team was extremely polite, hygienic, and punctual. Definitely booking them again!',
    },
    {
      id: 3,
      name: 'Anjali Gupta',
      role: 'Hydra Facial Client',
      rating: 5,
      comment: 'The Hydra Facial service here is amazing. My skin has never felt this hydrated and clean. Madhu explained each step of the treatment and used premium quality products. The studio vibe is very calm and luxury.',
    },
    {
      id: 4,
      name: 'Pooja Yadav',
      role: 'Regular Client',
      rating: 5,
      comment: 'Best beauty parlour near Pahasu Road! I visit regularly for hair styling, threading, and nail art. The precision they offer is outstanding. They use only high-end brands and the hygiene levels are top-notch.',
    },
  ]

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === reviewsList.length - 1 ? 0 : prevIndex + 1
    )
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? reviewsList.length - 1 : prevIndex - 1
    )
  }

  return (
    <section id="reviews" className="py-20 bg-blush/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block">
            Client Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-rose-gold mx-auto rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Decorative Quote Icon */}
          <div className="absolute -top-10 -left-6 opacity-10 text-rose-mauve pointer-events-none">
            <Quote className="h-24 w-24 transform -scale-x-100" />
          </div>

          <div className="bg-white rounded-2xl border border-rose-gold/30 p-8 sm:p-12 shadow-md relative z-10 hover-gold-glow min-h-[300px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Star Rating */}
                <div className="flex space-x-1 text-rose-gold">
                  {Array.from({ length: reviewsList[currentIndex].rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-body text-sm sm:text-base lg:text-lg text-plum-black/90 italic leading-relaxed">
                  "{reviewsList[currentIndex].comment}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-4 border-t border-rose-gold/20">
                  <div className="w-12 h-12 bg-rose-mauve/20 rounded-full flex items-center justify-center font-heading text-xl font-bold text-rose-mauve border border-rose-gold/30">
                    {reviewsList[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-plum-black">
                      {reviewsList[currentIndex].name}
                    </h4>
                    <p className="font-body text-xs text-rose-mauve font-semibold uppercase tracking-wider">
                      {reviewsList[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-end space-x-3 mt-8">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full border border-rose-gold/60 text-rose-mauve hover:bg-rose-mauve hover:text-white hover:border-rose-mauve transition-all duration-300 active:scale-90"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full border border-rose-gold/60 text-rose-mauve hover:bg-rose-mauve hover:text-white hover:border-rose-mauve transition-all duration-300 active:scale-90"
                aria-label="Next review"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
