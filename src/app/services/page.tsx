'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  Stethoscope, Heart, Baby, Sparkles, Activity, Leaf,
  CheckCircle, ArrowRight, Calendar,
} from 'lucide-react'

const services = [
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description:
      'Our General Medicine department is the cornerstone of primary healthcare. We provide comprehensive evaluations, manage chronic conditions, and coordinate your overall health journey.',
    features: [
      'Annual Wellness Check-ups',
      'Chronic Disease Management',
      'Vaccinations & Immunizations',
      'Lab Tests & Referrals',
      'Preventive Health Screenings',
    ],
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    accent: '#3b82f6',
  },
  {
    icon: Heart,
    title: 'Cardiology',
    description:
      'Advanced cardiovascular care delivered by fellowship-trained cardiologists. From diagnosis to treatment, we manage heart health with precision and compassion.',
    features: [
      'ECG & Echocardiogram',
      'Heart Failure Management',
      'Hypertension Treatment',
      'Arrhythmia Care',
      'Cardiac Rehabilitation',
    ],
    color: 'bg-red-50',
    iconColor: 'text-red-500',
    accent: '#ef4444',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description:
      'Specialized care designed for the youngest patients. Our pediatricians create a safe, welcoming environment for children from newborns to adolescents.',
    features: [
      'Newborn & Infant Care',
      'Growth Monitoring',
      'Childhood Vaccinations',
      'Developmental Assessments',
      'Adolescent Health',
    ],
    color: 'bg-amber-50',
    iconColor: 'text-amber-500',
    accent: '#f59e0b',
  },
  {
    icon: Sparkles,
    title: 'Dermatology',
    description:
      'Expert diagnosis and treatment of all skin, hair, and nail conditions. We combine medical dermatology with evidence-based cosmetic procedures.',
    features: [
      'Acne & Eczema Treatment',
      'Skin Cancer Screening',
      'Psoriasis Management',
      'Cosmetic Procedures',
      'Allergy Patch Testing',
    ],
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    accent: '#9333ea',
  },
  {
    icon: Activity,
    title: 'Orthopedics',
    description:
      'Comprehensive musculoskeletal care covering bones, joints, muscles, and sports injuries. We restore mobility and improve quality of life.',
    features: [
      'Fracture Management',
      'Joint Replacement Guidance',
      'Sports Injury Treatment',
      'Physical Therapy Referrals',
      'Spine Care',
    ],
    color: 'bg-green-50',
    iconColor: 'text-green-600',
    accent: '#16a34a',
  },
  {
    icon: Leaf,
    title: 'Nutrition & Diet',
    description:
      'Personalized dietary guidance backed by clinical evidence. Our nutritionists create tailored plans to meet your specific health goals.',
    features: [
      'Weight Management Plans',
      'Diabetes Diet Therapy',
      'Sports Nutrition',
      'Food Allergy Guidance',
      'Clinical Nutrition Support',
    ],
    color: 'bg-teal-50',
    iconColor: 'text-teal-600',
    accent: '#0d9488',
  },
]

export default function ServicesPage() {
  const gridRef = useRef(null)
  const isInView = useInView(gridRef, { once: true, margin: '-60px' })

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d2035] via-deep-blue to-[#1a4a7a] py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots2" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots2)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-4">
              What We Offer
            </span>
            <h1 className="font-merriweather text-4xl md:text-5xl font-bold mb-5">
              Comprehensive Medical <span className="text-soft-green">Services</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
              From primary care to specialized treatments, our team provides expert care across
              multiple disciplines under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={gridRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`grid md:grid-cols-2 gap-0 bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300 ${
                  i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Icon panel */}
                <div className={`${service.color} p-10 flex flex-col justify-center items-center text-center`}>
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
                    <service.icon className={`w-10 h-10 ${service.iconColor}`} />
                  </div>
                  <h2 className="font-merriweather text-2xl font-bold text-deep-blue mb-3">
                    {service.title}
                  </h2>
                  <Link
                    href="/appointments"
                    className="inline-flex items-center gap-2 bg-deep-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-soft-green transition-colors mt-4"
                  >
                    <Calendar className="w-4 h-4" /> Book Now
                  </Link>
                </div>

                {/* Content panel */}
                <div className="p-10">
                  <p className="text-gray-600 leading-relaxed mb-7">{service.description}</p>
                  <div className="space-y-2.5">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <CheckCircle className="w-4 h-4 text-soft-green shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href="/appointments"
                    className="inline-flex items-center gap-1.5 text-soft-green font-semibold text-sm mt-6 hover:gap-2.5 transition-all duration-200"
                  >
                    Schedule a Consultation <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-pale-blue">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Book a general consultation and our team will guide you to the right specialist.
          </p>
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 bg-soft-green text-white px-9 py-4 rounded-full font-semibold hover:bg-deep-blue transition-colors duration-300 shadow-lg"
          >
            <Calendar className="w-5 h-5" /> Book a Consultation
          </Link>
        </div>
      </section>
    </>
  )
}
