import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MapPin, Mail, Clock, Calendar, CheckCircle2, AlertCircle } from 'lucide-react'

export default function Contact({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false)

  // Pre-select service when clicked from the Services section
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }))
    }
  }, [selectedService])

  const services = [
    'Bridal Makeup',
    'Party Makeup',
    'Skincare & Hydra Facials',
    'Professional Hair Styling',
    'Bridal Mehendi',
    'Saree & Dupatta Draping',
    'Threading & Waxing',
    'Nail Extension & Artistry',
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    
    // Indian Phone format validation
    const phoneRegex = /^[6-9]\d{9}$/
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number'
    }

    if (!formData.service) newErrors.service = 'Please select a service'
    if (!formData.date) newErrors.date = 'Preferred date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      // Simulate form submission success
      setIsSubmitSuccess(true)
      setFormData({
        name: '',
        phone: '',
        service: '',
        date: '',
        message: '',
      })
      setTimeout(() => {
        setIsSubmitSuccess(false)
      }, 6000)
    }
  }

  return (
    <section id="contact" className="py-20 bg-blush/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-rose-mauve font-accent text-3xl font-medium tracking-wide block">
            Book Your Session
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-wide text-plum-black">
            Get in Touch with Us
          </h2>
          <div className="w-24 h-1 bg-rose-gold mx-auto rounded-full" />
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-rose-gold/30 rounded-2xl p-6 sm:p-10 shadow-lg hover-gold-glow relative overflow-hidden"
          >
            {/* Soft decorative header glow */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-gold via-rose-mauve to-deep-berry" />

            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-plum-black mb-6 flex items-center">
              <Calendar className="h-6 w-6 text-rose-mauve mr-2.5" />
              Appointment Booking
            </h3>

            <AnimatePresence mode="wait">
              {isSubmitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-4 py-12"
                >
                  <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto animate-bounce" />
                  <div className="space-y-2">
                    <h4 className="font-heading text-2xl font-bold text-emerald-800">Booking Request Sent!</h4>
                    <p className="font-body text-sm text-emerald-700 leading-relaxed max-w-sm mx-auto">
                      Thank you for choosing Chhavi Makeover. Madhu Raghav will contact you shortly on your phone to confirm your date and slot details.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name field */}
                  <div className="space-y-1">
                    <label htmlFor="name" className="font-body text-xs sm:text-sm font-semibold text-plum-black/80">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={`w-full bg-blush/40 border rounded-lg px-4 py-3 font-body text-sm text-plum-black placeholder-plum-black/40 focus:outline-none focus:ring-1 focus:ring-rose-mauve transition-all duration-300 ${
                        errors.name ? 'border-red-400 focus:ring-red-400' : 'border-rose-gold/40'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs font-semibold flex items-center mt-1">
                        <AlertCircle className="h-3.5 w-3.5 mr-1 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone & Date fields Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone field */}
                    <div className="space-y-1">
                      <label htmlFor="phone" className="font-body text-xs sm:text-sm font-semibold text-plum-black/80">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className={`w-full bg-blush/40 border rounded-lg px-4 py-3 font-body text-sm text-plum-black placeholder-plum-black/40 focus:outline-none focus:ring-1 focus:ring-rose-mauve transition-all duration-300 ${
                          errors.phone ? 'border-red-400 focus:ring-red-400' : 'border-rose-gold/40'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs font-semibold flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Date field */}
                    <div className="space-y-1">
                      <label htmlFor="date" className="font-body text-xs sm:text-sm font-semibold text-plum-black/80">
                        Preferred Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className={`w-full bg-blush/40 border rounded-lg px-4 py-3 font-body text-sm text-plum-black focus:outline-none focus:ring-1 focus:ring-rose-mauve transition-all duration-300 ${
                          errors.date ? 'border-red-400 focus:ring-red-400' : 'border-rose-gold/40'
                        }`}
                      />
                      {errors.date && (
                        <p className="text-red-500 text-xs font-semibold flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1 shrink-0" />
                          {errors.date}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Service Dropdown */}
                  <div className="space-y-1">
                    <label htmlFor="service" className="font-body text-xs sm:text-sm font-semibold text-plum-black/80">
                      Preferred Service <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full bg-blush/40 border rounded-lg px-4 py-3 font-body text-sm text-plum-black focus:outline-none focus:ring-1 focus:ring-rose-mauve transition-all duration-300 ${
                        errors.service ? 'border-red-400 focus:ring-red-400' : 'border-rose-gold/40'
                      }`}
                    >
                      <option value="">Select Service Package</option>
                      {services.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-red-500 text-xs font-semibold flex items-center mt-1">
                        <AlertCircle className="h-3.5 w-3.5 mr-1 shrink-0" />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="font-body text-xs sm:text-sm font-semibold text-plum-black/80">
                      Custom Message / Requirements
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Mention outfit colors, timings, or makeup preferences (e.g. HD/Airbrush)"
                      className="w-full bg-blush/40 border border-rose-gold/40 rounded-lg px-4 py-3 font-body text-sm text-plum-black placeholder-plum-black/40 focus:outline-none focus:ring-1 focus:ring-rose-mauve transition-all duration-300"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full relative overflow-hidden group flex items-center justify-center space-x-2 bg-deep-berry hover:bg-rose-mauve text-white py-3.5 rounded-xl font-body text-sm font-bold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-rose-glow hover:scale-[1.01]"
                  >
                    <span>Request Booking</span>
                    {/* Shimmer sweep effect */}
                    <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/20 opacity-30 group-hover:animate-[shimmer-sweep_1s_ease-in-out_infinite]" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Contact Details, Hours, Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Studio Details card */}
              <div className="bg-white border border-rose-gold/20 p-6 rounded-xl space-y-4 shadow-sm hover-gold-glow">
                <h4 className="font-heading text-xl font-bold text-plum-black flex items-center border-b border-rose-gold/15 pb-2">
                  <MapPin className="h-5 w-5 text-rose-mauve mr-2 shrink-0 animate-bounce" />
                  Our Studio
                </h4>
                <div className="font-body text-xs sm:text-sm text-plum-black/85 space-y-2">
                  <p className="font-semibold text-plum-black">Chhavi Makeover</p>
                  <p>Near KD Farmhouse,<br />Pahasu Road, Jhamka</p>
                  <a
                    href="tel:8445160606"
                    className="flex items-center space-x-1.5 text-rose-mauve hover:text-deep-berry font-bold transition-colors mt-2"
                  >
                    <Phone className="h-4 w-4" />
                    <span>8445160606</span>
                  </a>
                </div>
              </div>

              {/* Working Hours card */}
              <div className="bg-white border border-rose-gold/20 p-6 rounded-xl space-y-4 shadow-sm hover-gold-glow">
                <h4 className="font-heading text-xl font-bold text-plum-black flex items-center border-b border-rose-gold/15 pb-2">
                  <Clock className="h-5 w-5 text-rose-mauve mr-2 shrink-0" />
                  Working Hours
                </h4>
                <table className="w-full text-left font-body text-xs sm:text-sm text-plum-black/85">
                  <tbody>
                    <tr className="border-b border-rose-gold/10">
                      <td className="py-1 font-semibold">Mon - Sun</td>
                      <td className="py-1 text-right">10:00 AM - 7:00 PM</td>
                    </tr>
                    <tr>
                      <td colSpan="2" className="pt-2.5 text-[10px] text-rose-mauve font-semibold leading-snug">
                        * Note: Early morning or late evening bookings for Bridal Makeovers are available on pre-appointment request.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>

            {/* Embedded Google Map */}
            <div className="rounded-xl overflow-hidden border border-rose-gold/30 shadow-md aspect-[16/10] sm:aspect-[16/9] hover-gold-glow">
              <iframe
                title="Chhavi Makeover Google Map Location"
                src="https://maps.google.com/maps?q=KD%20Farmhouse,%20Pahasu%20Road,%20Jhamka&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  )
}
