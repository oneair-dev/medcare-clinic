'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowRight, Calendar, Shield, Star } from 'lucide-react'

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const trustRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from(badgeRef.current, { y: -20, opacity: 0, duration: 0.7 })
        .from(headlineRef.current, { y: 70, opacity: 0, duration: 1 }, '-=0.3')
        .from(subRef.current, { y: 40, opacity: 0, duration: 0.9 }, '-=0.6')
        .from(ctaRef.current, { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from(trustRef.current, { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0d2035] via-deep-blue to-[#1a4a7a]">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -right-60 w-[600px] h-[600px] bg-soft-green/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full" />
        {/* Grid dots */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div ref={badgeRef}>
              <span className="inline-flex items-center gap-2 bg-soft-green/15 border border-soft-green/30 text-soft-green rounded-full px-4 py-2 text-sm font-semibold mb-8">
                <span className="w-2 h-2 bg-soft-green rounded-full animate-pulse" />
                Available Today — Walk-ins Welcome
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="font-merriweather text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight mb-6"
            >
              Your Health,{' '}
              <span className="text-soft-green relative">
                Our Priority
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="6"
                  viewBox="0 0 200 6"
                  fill="none"
                >
                  <path
                    d="M0 3 Q50 6 100 3 Q150 0 200 3"
                    stroke="#4caf82"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.6"
                  />
                </svg>
              </span>
            </h1>

            <p
              ref={subRef}
              className="text-blue-100/90 text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
            >
              Comprehensive medical care with a personal touch. Our board-certified specialists
              are dedicated to your well-being, recovery, and long-term health.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2.5 bg-soft-green text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-[#3d9e72] transition-all duration-200 hover:scale-105 shadow-xl shadow-green-900/30"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-base hover:bg-white/20 transition-all duration-200 hover:scale-105"
              >
                Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Trust row */}
            <div ref={trustRef} className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 text-blue-200">
                <Shield className="w-5 h-5 text-soft-green" />
                <span className="text-sm font-medium">Board Certified</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium">5-Star Rated</span>
              </div>
              <div className="flex items-center gap-2 text-blue-200">
                <span className="w-2 h-2 bg-soft-green rounded-full" />
                <span className="text-sm font-medium">500+ Happy Patients</span>
              </div>
            </div>
          </div>

          {/* Right — SVG Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex justify-center items-center"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L1440 80L1440 30C1320 70 1080 10 720 45C360 80 120 5 0 30L0 80Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}

function HeroIllustration() {
  return (
    <div className="relative w-[420px] h-[420px]">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-white/10 animate-pulse-slow" />
      {/* Inner ring */}
      <div className="absolute inset-8 rounded-full border border-white/10" />
      {/* Center card */}
      <div className="absolute inset-12 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/20 shadow-2xl">
        <svg width="260" height="260" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Stethoscope body */}
          <circle cx="130" cy="185" r="38" fill="#4caf82" opacity="0.9" />
          <circle cx="130" cy="185" r="28" fill="#3d9e72" />
          {/* Cross on chest piece */}
          <rect x="124" y="170" width="12" height="30" rx="3" fill="white" />
          <rect x="115" y="179" width="30" height="12" rx="3" fill="white" />

          {/* Tube left */}
          <path
            d="M90 90 C88 110 85 130 90 150 C95 165 112 175 130 175"
            stroke="white"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tube right */}
          <path
            d="M170 90 C172 110 175 130 170 150 C165 165 148 175 130 175"
            stroke="white"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Ear pieces connector */}
          <path
            d="M75 80 Q130 55 185 80"
            stroke="white"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          {/* Ear pieces */}
          <circle cx="72" cy="82" r="12" fill="#4caf82" stroke="white" strokeWidth="3" />
          <circle cx="188" cy="82" r="12" fill="#4caf82" stroke="white" strokeWidth="3" />

          {/* ECG / heartbeat line */}
          <path
            d="M28 210 L55 210 L68 185 L82 235 L96 195 L110 210 L232 210"
            stroke="#4caf82"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* Floating cards */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 right-4 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
      >
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
          <span className="text-green-600 text-sm font-bold">✓</span>
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Today's Slots</p>
          <p className="text-sm text-deep-blue font-bold">12 Available</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -bottom-2 left-4 bg-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
      >
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
          <span className="text-deep-blue text-sm">★</span>
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Patient Rating</p>
          <p className="text-sm text-deep-blue font-bold">4.9 / 5.0</p>
        </div>
      </motion.div>
    </div>
  )
}
