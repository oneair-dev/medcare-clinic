'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { CheckCircle, Award, Users, Clock, GraduationCap, BookOpen, ArrowRight } from 'lucide-react'

const team = [
  { name: 'Dr. Fatima Nour', role: 'Cardiologist', experience: '12 years', initials: 'FN', bg: 'from-red-400 to-red-600', edu: 'Harvard Medical School' },
  { name: 'Dr. James Park', role: 'Pediatrician', experience: '8 years', initials: 'JP', bg: 'from-amber-400 to-amber-600', edu: 'Johns Hopkins University' },
  { name: 'Dr. Layla Omar', role: 'Dermatologist', experience: '10 years', initials: 'LO', bg: 'from-purple-400 to-purple-600', edu: 'Stanford Medical School' },
  { name: 'Dr. Carlos Vega', role: 'Orthopedist', experience: '14 years', initials: 'CV', bg: 'from-teal-400 to-teal-600', edu: 'Mayo Clinic College' },
]

const credentials = [
  'Board Certified in Internal Medicine & Cardiology',
  'Fellowship — Johns Hopkins University School of Medicine',
  'Member, American College of Physicians (FACP)',
  'Published in New England Journal of Medicine',
  'Speaker at 20+ International Medical Conferences',
  'Principal Investigator — 3 Clinical Research Trials',
]

const values = [
  {
    icon: Award,
    title: 'Excellence',
    text: 'We hold ourselves to the highest standards of medical practice, staying current with the latest advances in healthcare and continuously improving our methods.',
  },
  {
    icon: Users,
    title: 'Compassion',
    text: 'Every patient is treated with dignity, empathy, and individualized attention. We understand that every health journey is unique.',
  },
  {
    icon: Clock,
    title: 'Accessibility',
    text: 'Quality healthcare available when you need it, with minimal wait times, flexible scheduling, and emergency support.',
  },
]

function SectionHeader({ eyebrow, title, className = '' }: { eyebrow: string; title: string; className?: string }) {
  return (
    <div className={`text-center mb-14 ${className}`}>
      <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-3">
        {eyebrow}
      </span>
      <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue">{title}</h2>
    </div>
  )
}

export default function AboutPage() {
  const teamRef = useRef(null)
  const valuesRef = useRef(null)
  const teamInView = useInView(teamRef, { once: true, margin: '-80px' })
  const valuesInView = useInView(valuesRef, { once: true, margin: '-80px' })

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d2035] via-deep-blue to-[#1a4a7a] py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-4">
              About Us
            </span>
            <h1 className="font-merriweather text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Dedicated to Your Health &amp; <span className="text-soft-green">Well-Being</span>
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed mb-8">
              For over a decade, MedCare has been a trusted healthcare partner for thousands of
              families. Our team of board-certified specialists combines medical excellence with
              genuine compassion to deliver care you can count on.
            </p>
            <div className="flex gap-4">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 bg-soft-green text-white px-7 py-3.5 rounded-full font-semibold hover:bg-[#3d9e72] transition-colors"
              >
                Book Appointment
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-colors"
              >
                Our Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctor Bio */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative w-full aspect-[4/5] bg-gradient-to-br from-pale-blue to-blue-100 rounded-3xl overflow-hidden flex items-end justify-center">
                {/* Background rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full border-2 border-deep-blue/10" />
                  <div className="absolute w-48 h-48 rounded-full border border-soft-green/20" />
                </div>

                {/* Doctor SVG */}
                <svg width="280" height="360" viewBox="0 0 280 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
                  {/* White coat body */}
                  <rect x="50" y="170" width="180" height="160" rx="12" fill="white" stroke="#e0e7ef" strokeWidth="1.5" />
                  {/* Shirt underneath */}
                  <rect x="100" y="170" width="80" height="160" fill="#1a3c5e" />
                  {/* Tie */}
                  <path d="M132 175 L148 175 L152 220 L140 230 L128 220 Z" fill="#4caf82" />
                  {/* Arms */}
                  <rect x="15" y="170" width="42" height="110" rx="14" fill="white" stroke="#e0e7ef" strokeWidth="1.5" />
                  <rect x="223" y="170" width="42" height="110" rx="14" fill="white" stroke="#e0e7ef" strokeWidth="1.5" />
                  {/* Hands */}
                  <ellipse cx="36" cy="285" rx="20" ry="13" fill="#F0C8A0" />
                  <ellipse cx="244" cy="285" rx="20" ry="13" fill="#F0C8A0" />
                  {/* Clipboard in left hand */}
                  <rect x="10" y="250" width="48" height="36" rx="4" fill="#f0f4f8" stroke="#d1dce8" strokeWidth="1" />
                  <line x1="18" y1="260" x2="50" y2="260" stroke="#1a3c5e" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="18" y1="267" x2="44" y2="267" stroke="#4caf82" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="18" y1="274" x2="48" y2="274" stroke="#1a3c5e" strokeWidth="1" strokeLinecap="round" />
                  {/* Head */}
                  <ellipse cx="140" cy="105" rx="52" ry="58" fill="#F0C8A0" />
                  {/* Hair */}
                  <path d="M88 95 Q90 40 140 38 Q190 40 192 95 Q175 70 140 68 Q105 70 88 95Z" fill="#3D2314" />
                  {/* Eyes */}
                  <ellipse cx="122" cy="108" rx="7" ry="8" fill="white" />
                  <ellipse cx="158" cy="108" rx="7" ry="8" fill="white" />
                  <circle cx="124" cy="109" r="4" fill="#2c1a0e" />
                  <circle cx="160" cy="109" r="4" fill="#2c1a0e" />
                  <circle cx="125" cy="107" r="1.5" fill="white" />
                  <circle cx="161" cy="107" r="1.5" fill="white" />
                  {/* Nose */}
                  <path d="M136 120 Q140 128 144 120" stroke="#c8956c" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  {/* Smile */}
                  <path d="M125 138 Q140 150 155 138" stroke="#c8956c" strokeWidth="2" fill="none" strokeLinecap="round" />
                  {/* Stethoscope */}
                  <path d="M175 230 C180 255 182 275 170 285 C158 295 145 290 140 285" stroke="#4caf82" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <circle cx="138" cy="288" r="10" fill="#4caf82" />
                  <circle cx="138" cy="288" r="5" fill="#3d9e72" />
                  {/* Collar / Name badge */}
                  <rect x="118" y="168" width="44" height="20" rx="3" fill="#f0f4f8" stroke="#d1dce8" strokeWidth="1" />
                  <rect x="122" y="172" width="36" height="3" rx="1" fill="#1a3c5e" opacity="0.3" />
                  <rect x="122" y="179" width="24" height="2" rx="1" fill="#4caf82" opacity="0.5" />
                </svg>

                {/* Badge */}
                <div className="absolute top-6 right-6 bg-white rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <GraduationCap className="w-4 h-4 text-soft-green" />
                    <span className="text-xs text-gray-500 font-medium">Education</span>
                  </div>
                  <p className="text-deep-blue font-bold text-sm">Johns Hopkins</p>
                  <p className="text-gray-500 text-xs">Fellowship Graduate</p>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-3">
                Lead Physician
              </span>
              <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue mb-1">
                Dr. Ahmed Al-Hassan
              </h2>
              <p className="text-soft-green font-semibold mb-5">MD, FACP — Internal Medicine &amp; Cardiology</p>
              <p className="text-gray-600 leading-relaxed mb-4">
                With over 15 years of clinical experience, Dr. Al-Hassan has dedicated his career to advancing
                patient-centered care. He completed his fellowship at Johns Hopkins University School of Medicine
                and has published extensively in leading peer-reviewed medical journals.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                His philosophy centers on treating the whole person — not just the condition — ensuring that
                each patient leaves with clarity, confidence, and a clear path to better health.
              </p>

              <div className="space-y-3 mb-8">
                {credentials.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-soft-green shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <div className="bg-pale-blue rounded-2xl p-5 flex-1 text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    <BookOpen className="w-5 h-5 text-soft-green" />
                  </div>
                  <p className="font-bold text-deep-blue text-xl font-merriweather">25+</p>
                  <p className="text-gray-500 text-sm">Publications</p>
                </div>
                <div className="bg-pale-blue rounded-2xl p-5 flex-1 text-center">
                  <p className="font-bold text-deep-blue text-xl font-merriweather">15+</p>
                  <p className="text-gray-500 text-sm">Years Practice</p>
                </div>
                <div className="bg-pale-blue rounded-2xl p-5 flex-1 text-center">
                  <p className="font-bold text-deep-blue text-xl font-merriweather">2k+</p>
                  <p className="text-gray-500 text-sm">Patients Treated</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section ref={teamRef} className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Our Team" title="Meet Our Specialists" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className={`h-52 bg-gradient-to-br ${member.bg} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
                  <div className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center text-2xl font-bold text-deep-blue font-merriweather shadow-lg">
                    {member.initials}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-merriweather font-bold text-deep-blue text-base">{member.name}</h3>
                  <p className="text-soft-green text-sm font-medium mt-0.5">{member.role}</p>
                  <p className="text-gray-500 text-xs mt-1">{member.edu}</p>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400">{member.experience} experience</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What Drives Us" title="Our Core Values" />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-10 bg-pale-blue rounded-3xl hover:bg-deep-blue group transition-all duration-300"
              >
                <div className="w-16 h-16 bg-deep-blue group-hover:bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300">
                  <v.icon className="w-8 h-8 text-white group-hover:text-deep-blue transition-colors duration-300" />
                </div>
                <h3 className="font-merriweather text-xl font-bold text-deep-blue group-hover:text-white mb-4 transition-colors duration-300">
                  {v.title}
                </h3>
                <p className="text-gray-600 group-hover:text-blue-100 leading-relaxed text-sm transition-colors duration-300">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
