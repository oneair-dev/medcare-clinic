'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  Stethoscope,
  Heart,
  Baby,
  Sparkles,
  Activity,
  Leaf,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description:
      'Comprehensive primary care, routine check-ups, and preventive health screenings for patients of all ages.',
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    hoverBorder: 'hover:border-blue-200',
  },
  {
    icon: Heart,
    title: 'Cardiology',
    description:
      'Advanced heart care, ECG diagnostics, and expert management of cardiovascular conditions.',
    color: 'bg-red-50',
    iconColor: 'text-red-500',
    hoverBorder: 'hover:border-red-200',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description:
      'Gentle, specialized care for infants, children, and adolescents with a compassionate approach.',
    color: 'bg-yellow-50',
    iconColor: 'text-amber-500',
    hoverBorder: 'hover:border-yellow-200',
  },
  {
    icon: Sparkles,
    title: 'Dermatology',
    description:
      'Treatment of skin conditions, cosmetic procedures, and personalized skin health maintenance.',
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    hoverBorder: 'hover:border-purple-200',
  },
  {
    icon: Activity,
    title: 'Orthopedics',
    description:
      'Joint, bone, and muscle care including fracture management and post-surgical rehabilitation.',
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    hoverBorder: 'hover:border-green-200',
  },
  {
    icon: Leaf,
    title: 'Nutrition & Diet',
    description:
      'Personalized nutrition plans, dietary consultations, and comprehensive weight management programs.',
    color: 'bg-teal-50',
    iconColor: 'text-teal-600',
    hoverBorder: 'hover:border-teal-200',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-3">
            What We Offer
          </span>
          <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue mb-4">
            Our Medical Services
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Expert care across multiple specialties with state-of-the-art facilities and a
            dedicated team that puts you first.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className={`group relative bg-white border border-gray-100 ${service.hoverBorder} rounded-2xl p-7 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden`}
            >
              {/* Background blob on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              <div
                className={`relative w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>

              <h3 className="relative font-merriweather text-xl font-bold text-deep-blue mb-3">
                {service.title}
              </h3>
              <p className="relative text-gray-500 text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <Link
                href="/services"
                className="relative inline-flex items-center gap-1.5 text-soft-green font-semibold text-sm group-hover:gap-2.5 transition-all duration-200"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-14"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-deep-blue text-white px-9 py-4 rounded-full font-semibold hover:bg-soft-green transition-colors duration-300 shadow-lg"
          >
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
