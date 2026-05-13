'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, User, Phone, Stethoscope, CheckCircle, Loader2, MessageSquare } from 'lucide-react'

const services = [
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Dermatology',
  'Orthopedics',
  'Nutrition & Diet',
]

type FormState = {
  name: string
  phone: string
  service: string
  date: string
  message: string
}

const initialForm: FormState = { name: '', phone: '', service: '', date: '', message: '' }

function InputWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative group">
      {children}
    </div>
  )
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormState>>({})

  const validate = () => {
    const e: Partial<FormState> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.date) e.date = 'Please select a date'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 2200))
    setLoading(false)
    setSubmitted(true)
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setSubmitted(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center py-12 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-soft-green/10 rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle className="w-10 h-10 text-soft-green" />
          </motion.div>
          <h3 className="font-merriweather text-2xl font-bold text-deep-blue mb-3">
            Appointment Requested!
          </h3>
          <p className="text-gray-500 max-w-sm mb-2">
            Thank you, <strong className="text-deep-blue">{form.name}</strong>! We&apos;ll confirm your
            appointment for <strong className="text-deep-blue">{form.service}</strong> via phone within
            24 hours.
          </p>
          <p className="text-gray-400 text-sm mb-8">Reference: #{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
          <button
            onClick={reset}
            className="text-soft-green font-semibold hover:text-deep-blue transition-colors underline underline-offset-2"
          >
            Book Another Appointment
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-4"
          noValidate
        >
          {/* Name */}
          <InputWrapper>
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Full Name *"
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }) }}
              className={`w-full pl-12 pr-4 py-3.5 border rounded-xl text-sm transition-all outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green ${
                errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
          </InputWrapper>

          {/* Phone */}
          <InputWrapper>
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              placeholder="Phone Number *"
              value={form.phone}
              onChange={(e) => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }) }}
              className={`w-full pl-12 pr-4 py-3.5 border rounded-xl text-sm transition-all outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green ${
                errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
          </InputWrapper>

          {/* Service */}
          <InputWrapper>
            <Stethoscope className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <select
              value={form.service}
              onChange={(e) => { setForm({ ...form, service: e.target.value }); setErrors({ ...errors, service: '' }) }}
              className={`w-full pl-12 pr-4 py-3.5 border rounded-xl text-sm transition-all outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green appearance-none bg-white cursor-pointer ${
                errors.service ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'
              } ${!form.service ? 'text-gray-400' : 'text-gray-800'}`}
            >
              <option value="">Select Service *</option>
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.service && <p className="text-red-500 text-xs mt-1 ml-1">{errors.service}</p>}
          </InputWrapper>

          {/* Date */}
          <InputWrapper>
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="date"
              value={form.date}
              min={today}
              onChange={(e) => { setForm({ ...form, date: e.target.value }); setErrors({ ...errors, date: '' }) }}
              className={`w-full pl-12 pr-4 py-3.5 border rounded-xl text-sm transition-all outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green ${
                errors.date ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-gray-300'
              } ${!form.date ? 'text-gray-400' : 'text-gray-800'}`}
            />
            {errors.date && <p className="text-red-500 text-xs mt-1 ml-1">{errors.date}</p>}
          </InputWrapper>

          {/* Message */}
          <div className="relative">
            <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
            <textarea
              placeholder="Brief description of your concern (optional)"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={3}
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-soft-green/30 focus:border-soft-green transition-all resize-none hover:border-gray-300"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 bg-soft-green text-white py-4 rounded-xl font-semibold text-base hover:bg-deep-blue transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-green-900/20 hover:shadow-deep-blue/20 hover:scale-[1.01] active:scale-[0.99]"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing your request...
              </>
            ) : (
              <>
                <Calendar className="w-5 h-5" />
                Confirm Appointment
              </>
            )}
          </button>

          {/* Loading skeleton overlay */}
          {loading && (
            <div className="space-y-2 mt-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-3 bg-gray-100 rounded-full animate-pulse"
                  style={{ width: `${75 - i * 15}%` }}
                />
              ))}
            </div>
          )}

          <p className="text-center text-xs text-gray-400">
            We&apos;ll confirm your appointment within 24 hours via phone.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
