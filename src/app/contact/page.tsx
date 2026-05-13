'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    primary: '+1 (234) 567-890',
    secondary: '+1 (234) 567-891 (Emergency)',
    href: 'tel:+1234567890',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Mail,
    title: 'Email',
    primary: 'info@medcare.com',
    secondary: 'appointments@medcare.com',
    href: 'mailto:info@medcare.com',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: MapPin,
    title: 'Address',
    primary: '123 Medical Center Drive',
    secondary: 'Health City, HC 45678',
    href: '#map',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Clock,
    title: 'Clinic Hours',
    primary: 'Mon–Fri: 8:00 AM – 6:00 PM',
    secondary: 'Sat: 9 AM–2 PM | Sun: Emergency',
    color: 'bg-amber-50 text-amber-600',
  },
]

type FormState = { name: string; email: string; subject: string; message: string }
const initial: FormState = { name: '', email: '', subject: '', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initial)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 2000))
    setLoading(false)
    setDone(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0d2035] via-deep-blue to-[#1a4a7a] py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots4" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots4)" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-4">
              Get in Touch
            </span>
            <h1 className="font-merriweather text-4xl md:text-5xl font-bold mb-5">
              We&apos;re Here to <span className="text-soft-green">Help</span>
            </h1>
            <p className="text-blue-100 text-lg max-w-xl mx-auto">
              Whether you have a question, need directions, or want to leave feedback — our team is
              ready to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 bg-pale-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="bg-white rounded-2xl p-6 h-full shadow-sm hover:shadow-md transition-shadow group">
                  <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-deep-blue mb-2">{item.title}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-gray-700 text-sm hover:text-soft-green transition-colors block">
                      {item.primary}
                    </a>
                  ) : (
                    <p className="text-gray-700 text-sm">{item.primary}</p>
                  )}
                  <p className="text-gray-500 text-xs mt-1">{item.secondary}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-merriweather text-2xl font-bold text-deep-blue mb-6">Find Us</h2>
              <div
                id="map"
                className="w-full h-[420px] rounded-3xl overflow-hidden relative bg-gradient-to-br from-pale-blue to-blue-100 border border-blue-100 shadow-sm"
              >
                {/* Simulated map */}
                <svg width="100%" height="100%" viewBox="0 0 600 420" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Streets */}
                  <rect width="600" height="420" fill="#e8f0f7" />
                  {/* Blocks */}
                  <rect x="40" y="40" width="160" height="100" rx="4" fill="#d5e3f0" />
                  <rect x="220" y="40" width="160" height="100" rx="4" fill="#d5e3f0" />
                  <rect x="400" y="40" width="160" height="100" rx="4" fill="#d5e3f0" />
                  <rect x="40" y="180" width="100" height="120" rx="4" fill="#d5e3f0" />
                  <rect x="400" y="180" width="160" height="120" rx="4" fill="#d5e3f0" />
                  <rect x="40" y="340" width="160" height="60" rx="4" fill="#d5e3f0" />
                  <rect x="360" y="340" width="200" height="60" rx="4" fill="#d5e3f0" />
                  {/* Roads */}
                  <rect x="0" y="155" width="600" height="16" fill="#c8d8e8" />
                  <rect x="0" y="310" width="600" height="16" fill="#c8d8e8" />
                  <rect x="190" y="0" width="16" height="420" fill="#c8d8e8" />
                  <rect x="370" y="0" width="16" height="420" fill="#c8d8e8" />
                  {/* Road markings */}
                  {[0,60,120,180,240,300,360,420,480].map(x => (
                    <rect key={x} x={x} y="161" width="30" height="4" rx="2" fill="white" opacity="0.7" />
                  ))}
                  {/* Highlighted building (clinic) */}
                  <rect x="220" y="180" width="140" height="120" rx="8" fill="#1a3c5e" />
                  <rect x="228" y="190" width="124" height="100" rx="4" fill="#1e4976" />
                  {/* Cross on building */}
                  <rect x="272" y="215" width="36" height="10" rx="2" fill="#4caf82" />
                  <rect x="282" y="205" width="16" height="30" rx="2" fill="#4caf82" />
                  {/* Location pin */}
                  <circle cx="290" cy="160" r="18" fill="#ef4444" />
                  <path d="M290 178 L282 162 A8 8 0 1 1 298 162 Z" fill="#ef4444" />
                  <circle cx="290" cy="158" r="6" fill="white" />
                  {/* Label */}
                  <rect x="220" y="308" width="140" height="24" rx="4" fill="white" />
                  <text x="290" y="325" textAnchor="middle" fill="#1a3c5e" fontSize="11" fontFamily="sans-serif" fontWeight="600">MedCare Clinic</text>
                  {/* Streets labels */}
                  <text x="95" y="151" textAnchor="middle" fill="#8fa8c0" fontSize="10" fontFamily="sans-serif">Medical Ave</text>
                  <text x="490" y="151" textAnchor="middle" fill="#8fa8c0" fontSize="10" fontFamily="sans-serif">Medical Ave</text>
                </svg>

                {/* Overlay info card */}
                <div className="absolute bottom-4 left-4 bg-white rounded-xl p-3 shadow-md max-w-[200px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-soft-green rounded-full flex items-center justify-center">
                      <MapPin className="w-3 h-3 text-white" />
                    </div>
                    <p className="font-semibold text-deep-blue text-xs">MedCare Clinic</p>
                  </div>
                  <p className="text-gray-500 text-[11px]">123 Medical Center Drive</p>
                  <p className="text-gray-500 text-[11px]">Health City, HC 45678</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xs">★</span>
                    ))}
                    <span className="text-gray-500 text-[10px] ml-1">4.9 (180 reviews)</span>
                  </div>
                </div>
              </div>

              {/* Directions */}
              <div className="mt-5 grid grid-cols-2 gap-4">
                <a
                  href="#"
                  className="flex items-center justify-center gap-2 bg-pale-blue text-deep-blue px-4 py-3 rounded-xl text-sm font-semibold hover:bg-deep-blue hover:text-white transition-all duration-200"
                >
                  <MapPin className="w-4 h-4" /> Get Directions
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center gap-2 bg-soft-green text-white px-4 py-3 rounded-xl text-sm font-semibold hover:bg-deep-blue transition-colors duration-200"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h2 className="font-merriweather text-2xl font-bold text-deep-blue mb-6">Send Us a Message</h2>

              {done ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-16 h-16 bg-soft-green/10 rounded-full flex items-center justify-center mb-5">
                    <CheckCircle className="w-8 h-8 text-soft-green" />
                  </div>
                  <h3 className="font-merriweather text-xl font-bold text-deep-blue mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Thank you for reaching out. We&apos;ll get back to you within 1–2 business days.
                  </p>
                  <button onClick={() => { setDone(false); setForm(initial) }} className="mt-6 text-soft-green font-semibold text-sm hover:underline">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us more about your inquiry..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 bg-deep-blue text-white py-4 rounded-xl font-semibold text-sm hover:bg-soft-green transition-all duration-300 disabled:opacity-60 shadow-lg"
                  >
                    {loading ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-5 h-5" /> Send Message</>
                    )}
                  </button>
                  <p className="text-center text-xs text-gray-400">
                    We typically respond within 1–2 business days.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="py-16 bg-pale-blue">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-merriweather text-2xl font-bold text-deep-blue text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              { q: 'Do I need a referral to see a specialist?', a: 'No referral is needed for most of our specialist services. You can book directly through our appointments page.' },
              { q: 'How early should I arrive for my appointment?', a: 'Please arrive 10–15 minutes before your scheduled time to complete check-in paperwork.' },
              { q: 'Do you accept insurance?', a: 'Yes, we accept most major health insurance plans. Please call our office to verify your specific coverage.' },
              { q: 'Can I get same-day appointments?', a: 'Same-day appointments are available for urgent medical needs. Call us early in the morning for best availability.' },
            ].map((faq) => (
              <details
                key={faq.q}
                className="bg-white rounded-2xl overflow-hidden group shadow-sm"
              >
                <summary className="px-6 py-4 cursor-pointer font-semibold text-deep-blue flex items-center justify-between select-none list-none">
                  {faq.q}
                  <span className="w-6 h-6 bg-pale-blue rounded-full flex items-center justify-center text-soft-green group-open:rotate-45 transition-transform duration-200 shrink-0 ml-4 text-lg leading-none">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
