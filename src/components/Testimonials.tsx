'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'General Medicine Patient',
    text: 'The care I received at MedCare was exceptional. The doctors took time to truly listen to my concerns and provided a comprehensive treatment plan. I felt completely at ease throughout every visit.',
    rating: 5,
    initials: 'SJ',
    bg: 'from-blue-500 to-blue-700',
  },
  {
    name: 'Michael Chen',
    role: 'Cardiology Patient',
    text: 'After years of searching for a cardiologist I could trust, I finally found MedCare. The diagnostic process was incredibly thorough, and the follow-up care has been outstanding. I cannot recommend them enough.',
    rating: 5,
    initials: 'MC',
    bg: 'from-soft-green to-[#3d9e72]',
  },
  {
    name: 'Aisha Al-Rashid',
    role: 'Pediatrics Parent',
    text: 'Taking my children to MedCare for their check-ups has been a wonderful experience. The pediatricians are incredibly gentle and patient with kids. My children actually look forward to their appointments!',
    rating: 5,
    initials: 'AA',
    bg: 'from-purple-500 to-purple-700',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const go = useCallback(
    (next: number) => {
      setDirection(next > current ? 1 : -1)
      setCurrent((next + testimonials.length) % testimonials.length)
    },
    [current]
  )

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(current + 1), 5000)
    return () => clearInterval(t)
  }, [current, paused, go])

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  }

  return (
    <section ref={ref} className="py-24 bg-pale-blue relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-soft-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-deep-blue/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-3">
            Testimonials
          </span>
          <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue">
            What Our Patients Say
          </h2>
        </motion.div>

        {/* Carousel */}
        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden min-h-[320px] flex items-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-white rounded-3xl p-8 md:p-12 shadow-lg shadow-blue-900/8 relative"
              >
                {/* Quote icon */}
                <Quote className="absolute top-8 right-8 w-10 h-10 text-pale-blue fill-pale-blue" />

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic relative z-10">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className={`w-13 h-13 w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].bg} flex items-center justify-center text-white font-bold text-base shadow-md`}
                  >
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="font-semibold text-deep-blue font-merriweather">
                      {testimonials[current].name}
                    </p>
                    <p className="text-gray-500 text-sm">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => go(current - 1)}
              className="w-10 h-10 rounded-full border-2 border-deep-blue text-deep-blue flex items-center justify-center hover:bg-deep-blue hover:text-white transition-all duration-200 hover:scale-105"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'bg-soft-green w-7 h-3'
                      : 'bg-gray-300 hover:bg-gray-400 w-3 h-3'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => go(current + 1)}
              className="w-10 h-10 rounded-full border-2 border-deep-blue text-deep-blue flex items-center justify-center hover:bg-deep-blue hover:text-white transition-all duration-200 hover:scale-105"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
