import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2, Eye } from 'lucide-react'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)
  
  // Before/After Slider State
  const [sliderPosition, setSliderPosition] = useState(50)
  const isDragging = useRef(false)
  const sliderRef = useRef(null)

  // Before/After handler
  const handleSliderMove = (clientX) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleTouchMove = (e) => {
    if (!isDragging.current) return
    handleSliderMove(e.touches[0].clientX)
  }

  const handleMouseMove = (e) => {
    if (!isDragging.current) return
    handleSliderMove(e.clientX)
  }

  useEffect(() => {
    const handleMouseUp = () => {
      isDragging.current = false
    }
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchend', handleMouseUp)
    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchend', handleMouseUp)
    }
  }, [])

  // Gallery items list
  const galleryItems = [
    {
      id: 1,
      category: 'bridal',
      title: 'Royal Indian Bridal Glow',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      category: 'makeup',
      title: 'Glamorous Eye Artistry',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      category: 'hair',
      title: 'Signature Bridal Bun & Curls',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 4,
      category: 'makeup',
      title: 'HD Reception Glam',
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 5,
      category: 'bridal',
      title: 'Traditional Bridal Mehendi',
      image: 'https://images.unsplash.com/photo-1605697040924-850d9a6b73de?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 6,
      category: 'nails',
      title: 'Chrome Gold Gel Nails',
      image: 'https://images.unsplash.com/photo-1604654894610-df4906b197ae?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 7,
      category: 'makeup',
      title: 'Glossy Makeup Styling',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 8,
      category: 'bridal',
      title: 'Gold Kundan Bridal Look',
      image: 'https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=800&auto=format&fit=crop',
    },
  ]

  const categories = [
    { key: 'all', label: 'Show All' },
    { key: 'bridal', label: 'Bridal Specials' },
    { key: 'makeup', label: 'Makeup Artistry' },
    { key: 'hair', label: 'Hairstyling' },
    { key: 'nails', label: 'Nail Art' },
  ]

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory)

  // Lightbox handlers
  const handleNext = (e) => {
    e.stopPropagation()
    setSelectedImageIndex((prevIndex) => 
      prevIndex === filteredItems.length - 1 ? 0 : prevIndex + 1
    )
  }

  const handlePrev = (e) => {
    e.stopPropagation()
    setSelectedImageIndex((prevIndex) => 
      prevIndex === 0 ? filteredItems.length - 1 : prevIndex - 1
    )
  }

  return (
    <section id="gallery" className="py-20 bg-blush">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block">
            Client Transformations
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black">
            Our Glamour Gallery
          </h2>
          <div className="w-24 h-1 bg-rose-gold mx-auto rounded-full" />
          <p className="font-body text-sm sm:text-base text-plum-black/85 leading-relaxed pt-2">
            Witness the magical makeovers and stunning transformations created by Madhu Raghav. Swipe the slider below to see the dramatic bridal reveal.
          </p>
        </div>

        {/* Before / After Interactive Slider */}
        <div className="max-w-3xl mx-auto mb-16 bg-white p-4 sm:p-6 rounded-2xl border border-rose-gold/30 shadow-lg">
          <h3 className="font-heading text-2xl font-bold text-plum-black text-center mb-6 flex items-center justify-center">
            <Eye className="h-5 w-5 text-rose-mauve mr-2 animate-pulse" />
            Interactive Bridal Transformation
          </h3>
          <div 
            ref={sliderRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-xl overflow-hidden cursor-ew-resize select-none border border-rose-gold/20 shadow-md"
          >
            {/* Before Image (Clean Model Skin) */}
            <img 
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop" 
              alt="Before Makeover" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute top-4 left-4 z-10 bg-plum-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-md font-body text-xs font-semibold uppercase tracking-wider">
              Before
            </div>

            {/* After Image (Full Bridal Glam Makeup) */}
            <div 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none overflow-hidden"
              style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop" 
                alt="After Makeover" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ width: '100%' }}
              />
              <div className="absolute top-4 right-4 z-10 bg-deep-berry/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-md font-body text-xs font-semibold uppercase tracking-wider">
                After Glamour
              </div>
            </div>

            {/* Drag Divider Bar */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-lg"
              style={{ left: `${sliderPosition}%` }}
              onMouseDown={() => { isDragging.current = true }}
              onTouchStart={() => { isDragging.current = true }}
            >
              {/* Handle Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-2 border-rose-gold text-rose-mauve rounded-full flex items-center justify-center shadow-lg pointer-events-none">
                <div className="flex space-x-0.5">
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-xs font-semibold text-plum-black/60 uppercase tracking-widest mt-4">
            Drag the handle to slide & reveal transformation
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full font-body text-sm font-semibold tracking-wide transition-all duration-300 border ${
                activeCategory === cat.key
                  ? 'bg-deep-berry border-deep-berry text-white shadow-md'
                  : 'bg-white border-rose-gold/40 text-plum-black hover:border-rose-mauve hover:text-rose-mauve'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Gallery */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative bg-white rounded-xl overflow-hidden border border-rose-gold/20 aspect-square group shadow-sm hover-gold-glow cursor-pointer"
                onClick={() => setSelectedImageIndex(idx)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  loading="lazy"
                />
                
                {/* Hover overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-plum-black/80 via-plum-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-rose-gold text-xs uppercase tracking-widest font-semibold mb-1 font-body">
                    {item.category}
                  </span>
                  <h4 className="font-heading text-lg font-bold text-white leading-tight">
                    {item.title}
                  </h4>
                  <div className="mt-3 flex items-center space-x-1.5 text-white/95 text-xs font-semibold uppercase tracking-wider font-body">
                    <Maximize2 className="h-4 w-4 text-rose-gold" />
                    <span>Zoom In</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-plum-black/95 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setSelectedImageIndex(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-50"
                aria-label="Close Lightbox"
              >
                <X className="h-8 w-8" />
              </button>

              {/* Next/Prev Navigation */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-50"
                aria-label="Previous Image"
              >
                <ChevronLeft className="h-10 w-10" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full hover:bg-white/10 transition-colors z-50"
                aria-label="Next Image"
              >
                <ChevronRight className="h-10 w-10" />
              </button>

              {/* Display Image Block */}
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25 }}
                className="relative max-w-4xl max-h-[80vh] overflow-hidden rounded-lg border border-rose-gold/20 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[selectedImageIndex].image}
                  alt={filteredItems[selectedImageIndex].title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg"
                />
                
                {/* Details Footer */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <span className="text-rose-gold text-xs uppercase tracking-widest font-semibold font-body">
                    {filteredItems[selectedImageIndex].category}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold mt-1">
                    {filteredItems[selectedImageIndex].title}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
