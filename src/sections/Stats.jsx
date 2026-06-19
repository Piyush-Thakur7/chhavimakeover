import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function CountUpNumber({ value, suffix = "" }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Clean non-numeric characters to get target value
  const target = parseInt(value.replace(/[^0-9]/g, ''), 10)

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const duration = 2000 // 2 seconds animation
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsedTime = currentTime - startTime
      const progress = Math.min(elapsedTime / duration, 1)
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress)
      
      const currentCount = Math.floor(easeProgress * target)
      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, target])

  return (
    <span ref={ref} className="font-heading font-bold">
      {count}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const statsList = [
    { value: '8+', label: 'Years of Experience', suffix: '+' },
    { value: '2500+', label: 'Happy Clients', suffix: '+' },
    { value: '500+', label: 'Bridal Makeovers', suffix: '+' },
    { value: '15+', label: 'Premium Services', suffix: '+' },
  ]

  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-r from-deep-berry to-rose-mauve text-white overflow-hidden">
      {/* Sparkles / glitter effect behind text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,165,130,0.15),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {statsList.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-2 border-r last:border-r-0 border-white/10 md:border-r border-white/20 last:md:border-none"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-rose-gold">
                <CountUpNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-blush/90 uppercase font-body">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
