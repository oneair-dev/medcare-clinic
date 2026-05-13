'use client'

import { motion } from 'framer-motion'
import BookingForm from '@/components/BookingForm'
import { Clock, Phone, MapPin, CheckCircle, Calendar } from 'lucide-react'

const steps = [
  { number: '01', title: 'Fill the Form', desc: 'Enter your details and preferred appointment time.' },
  { number: '02', title: 'We Confirm', desc: "Our team calls you within 24 hours to confirm availability." },
  { number: '03', title: 'Visit Us', desc: 'Arrive 10 minutes early to complete your check-in.' },
  { number: '04', title: 'Get Care', desc: 'Receive personalised, expert medical attention.' },
]

const info = [
  { icon: Clock, title: 'Clinic Hours', lines: ['Mon–Fri: 8:00 AM – 6:00 PM', 'Saturday: 9:00 AM – 2:00 PM', 'Sunday: Emergency Only'] },
  { icon: Phone, title: 'Phone', lines: ['+1 (234) 567-890', '+1 (234) 567-891 (Emergency)'] },
  { icon: MapPin, title: 'Address', lines: ['123 Medical Center Drive', 'Health City, HC 45678'] },
]

export default function AppointmentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d2035] via-deep-blue to-[#1a4a7a] py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots3" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots3)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-4">
              Book a Visit
            </span>
            <h1 className="font-merriweather text-4xl md:text-5xl font-bold mb-5">
              Schedule Your <span className="text-soft-green">Appointment</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">
              Taking control of your health starts with one step. Fill out the form below and we&apos;ll
              get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-pale-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-merriweather text-2xl font-bold text-deep-blue">How It Works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <div className="w-12 h-12 bg-soft-green/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="font-merriweather text-soft-green font-bold text-lg">{step.number}</span>
                </div>
                <h3 className="font-semibold text-deep-blue mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr,420px] gap-14 items-start">
            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-lg shadow-gray-100/80">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-soft-green/10 rounded-xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-soft-green" />
                  </div>
                  <div>
                    <h2 className="font-merriweather text-xl font-bold text-deep-blue">Book Appointment</h2>
                    <p className="text-gray-500 text-sm">All fields marked * are required</p>
                  </div>
                </div>
                <BookingForm />
              </div>
            </motion.div>

            {/* Sidebar info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {/* Contact cards */}
              {info.map((item) => (
                <div
                  key={item.title}
                  className="bg-pale-blue rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 bg-deep-blue rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-deep-blue mb-1.5">{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-gray-600 text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* What to bring */}
              <div className="bg-deep-blue rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-4">What to Bring</h3>
                <ul className="space-y-3">
                  {[
                    'Government-issued photo ID',
                    'Insurance card (if applicable)',
                    'List of current medications',
                    'Previous medical records',
                    'Referral letter (if needed)',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-soft-green shrink-0" />
                      <span className="text-blue-100 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Emergency */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                <p className="text-red-600 font-semibold text-sm mb-1">Medical Emergency?</p>
                <p className="text-red-500 text-xs mb-3">Do not use this form. Call immediately:</p>
                <a
                  href="tel:911"
                  className="inline-flex items-center gap-2 bg-red-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-red-600 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call 911
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
