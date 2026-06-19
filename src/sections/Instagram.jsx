import React from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Link as LinkIcon, Sparkles } from 'lucide-react'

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

export default function InstagramFeed() {
  const instaStats = [
    { label: 'posts', value: '124' },
    { label: 'followers', value: '1,003' },
    { label: 'following', value: '37' },
  ]

  const highlights = [
    { title: 'nani ka ghar', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=150&auto=format&fit=crop' },
    { title: 'welcome baby...', image: 'https://images.unsplash.com/photo-1519689680058-324335c77ebe?q=80&w=150&auto=format&fit=crop' },
    { title: 'Gunnu', image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=150&auto=format&fit=crop' },
    { title: 'Highlights', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=150&auto=format&fit=crop' },
  ]

  const posts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=500&auto=format&fit=crop',
      likes: '342',
      comments: '28',
      type: 'bridal',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=500&auto=format&fit=crop',
      likes: '210',
      comments: '15',
      type: 'makeup',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1632345031435-8797b2d58045?q=80&w=500&auto=format&fit=crop',
      likes: '488',
      comments: '42',
      type: 'bridal',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=500&auto=format&fit=crop',
      likes: '195',
      comments: '11',
      type: 'makeup',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=500&auto=format&fit=crop',
      likes: '302',
      comments: '22',
      type: 'studio',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=500&auto=format&fit=crop',
      likes: '276',
      comments: '19',
      type: 'cosmetic',
    },
  ]

  return (
    <section id="instagram" className="py-20 bg-blush">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block">
            Stay Connected
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black">
            Follow Us On Instagram
          </h2>
          <div className="w-24 h-1 bg-rose-gold mx-auto rounded-full" />
        </div>

        {/* Profile Mockup Dashboard */}
        <div className="bg-white rounded-2xl border border-rose-gold/30 p-6 sm:p-8 shadow-md space-y-8 mb-8">
          
          {/* Top row: Avatar, stats, bio */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-rose-gold/15">
            {/* Left: Avatar & Bio */}
            <div className="flex items-center space-x-6">
              {/* Profile Image Avatar */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[3px] bg-gradient-to-tr from-rose-gold via-rose-mauve to-deep-berry shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                    alt="Madhu Raghav Chhavi Makeover Profile"
                    className="w-full h-full object-cover rounded-full border border-white"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-deep-berry border-2 border-white rounded-full p-1.5 text-white">
                  <Instagram className="h-3 w-3" />
                </div>
              </div>

              {/* Bio & Details */}
              <div className="space-y-1">
                <div className="flex items-center space-x-2 flex-wrap">
                  <h3 className="font-body font-bold text-lg sm:text-xl text-plum-black">chhavimakeover_</h3>
                  <span className="text-xs bg-blush text-rose-mauve font-semibold px-2 py-0.5 rounded border border-rose-gold/30">Artist</span>
                </div>
                <p className="font-heading text-lg font-bold text-plum-black">Madhu Raghav Chhavi Makeover</p>
                <div className="font-body text-xs sm:text-sm text-plum-black/80 space-y-0.5">
                  <p>Booking 📞 <strong>8445160606</strong></p>
                  <p>✨ All Bridal Makeup</p>
                  <p>💆 Hydra facial Available</p>
                </div>
              </div>
            </div>

            {/* Right: Quick Stats */}
            <div className="flex justify-around md:justify-end gap-8 md:gap-12 py-2 border-y border-rose-gold/10 md:border-none">
              {instaStats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="font-heading text-xl sm:text-2xl font-bold text-plum-black">{stat.value}</p>
                  <p className="font-body text-xs text-plum-black/60 capitalize font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Middle row: Dashboard Actions */}
          <div className="flex flex-wrap gap-3">
            <a
              href="https://instagram.com/chhavimakeover_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] text-center bg-deep-berry hover:bg-rose-mauve text-white font-body text-sm font-bold py-2.5 rounded-lg transition-colors duration-300 shadow-sm"
            >
              Follow
            </a>
            <a
              href="tel:8445160606"
              className="flex-1 min-w-[120px] text-center bg-blush border border-rose-gold/40 hover:border-rose-mauve text-plum-black hover:text-rose-mauve font-body text-sm font-semibold py-2.5 rounded-lg transition-colors duration-300 shadow-sm"
            >
              Message
            </a>
            <a
              href="#contact"
              className="flex-1 min-w-[120px] text-center bg-blush border border-rose-gold/40 hover:border-rose-mauve text-plum-black hover:text-rose-mauve font-body text-sm font-semibold py-2.5 rounded-lg transition-colors duration-300 shadow-sm"
            >
              Contact
            </a>
          </div>

          {/* Highlights Circles */}
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-none">
            {highlights.map((hl, i) => (
              <div key={i} className="flex flex-col items-center space-y-1.5 shrink-0 select-none cursor-pointer group">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full p-[2px] bg-white border border-rose-gold/40 group-hover:border-rose-mauve transition-colors duration-300 overflow-hidden">
                  <img
                    src={hl.image}
                    alt={hl.title}
                    className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="font-body text-[10px] sm:text-xs font-semibold text-plum-black/80 max-w-[70px] truncate text-center">
                  {hl.title}
                </span>
              </div>
            ))}
          </div>

        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-12">
          {posts.map((post) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/chhavimakeover_"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative aspect-square rounded-lg overflow-hidden group shadow-sm"
            >
              <img
                src={post.image}
                alt="Instagram post thumbnail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Instagram Hover Stats Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 sm:gap-6 text-white z-10">
                <div className="flex items-center space-x-1 sm:space-x-1.5">
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5 fill-current text-rose-gold" />
                  <span className="font-body text-xs sm:text-sm font-bold">{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-1.5">
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 fill-current text-rose-gold" />
                  <span className="font-body text-xs sm:text-sm font-bold">{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer Redirect Button */}
        <div className="text-center">
          <a
            href="https://instagram.com/chhavimakeover_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-white hover:bg-rose-mauve border border-rose-gold/60 hover:border-rose-mauve text-rose-mauve hover:text-white px-7 py-3 rounded-full font-body text-sm font-bold tracking-wider transition-all duration-300 shadow-md hover-gold-glow hover:scale-105 active:scale-95"
          >
            <Instagram className="h-4 w-4" />
            <span>Visit @chhavimakeover_</span>
          </a>
        </div>

      </div>
    </section>
  )
}
