'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const stats = [
  { value: 500, suffix: '+', label: 'Happy Patients', description: 'Served with care' },
  { value: 10, suffix: '+', label: 'Years Experience', description: 'Of medical excellence' },
  { value: 15, suffix: '+', label: 'Specialties', description: 'Expert departments' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate', description: 'Patient feedback' },
]

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const countersRef = useRef<Array<HTMLSpanElement | null>>([])
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' })

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = countersRef.current[i]
        if (!el) return

        const obj = { val: 0 }
        gsap.to(obj, {
          val: stat.value,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          onUpdate() {
            if (el) el.textContent = Math.round(obj.val).toString()
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-20 overflow-hidden bg-gradient-to-r from-deep-blue via-[#1e4f7a] to-deep-blue"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M50 0L0 0 0 50" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-end justify-center gap-0.5 mb-2">
                <span
                  ref={(el) => { countersRef.current[i] = el }}
                  className="font-merriweather text-5xl md:text-6xl font-black text-white tabular-nums"
                >
                  0
                </span>
                <span className="font-merriweather text-4xl md:text-5xl font-black text-soft-green mb-1">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-white font-semibold text-base md:text-lg mb-1">{stat.label}</p>
              <p className="text-blue-300 text-sm">{stat.description}</p>
              <div className="w-8 h-0.5 bg-soft-green mx-auto mt-3 group-hover:w-16 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
