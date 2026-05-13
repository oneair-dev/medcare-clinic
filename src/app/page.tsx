import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Stats from '@/components/Stats'
import Testimonials from '@/components/Testimonials'
import Link from 'next/link'
import { ArrowRight, Calendar, Phone } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <Hero />

      <Services />

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-soft-green font-semibold text-xs uppercase tracking-[0.2em] mb-3">
                Why MedCare
              </span>
              <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-deep-blue mb-6">
                Healthcare You Can <span className="text-soft-green">Trust</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                We combine the latest medical technology with time-tested compassionate care to
                deliver outcomes that truly matter to our patients and their families.
              </p>
              <div className="space-y-4">
                {[
                  { title: 'Expert Specialists', desc: 'Board-certified doctors with decades of combined experience.' },
                  { title: 'Modern Diagnostics', desc: 'Latest equipment for accurate, fast diagnosis and treatment.' },
                  { title: 'Patient-First Approach', desc: 'Every decision made with your comfort and recovery in mind.' },
                  { title: 'Flexible Scheduling', desc: 'Same-day appointments and extended hours for your convenience.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-soft-green/15 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-soft-green rounded-full" />
                    </div>
                    <div>
                      <p className="font-semibold text-deep-blue">{item.title}</p>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual panel */}
            <div className="relative">
              <div className="bg-gradient-to-br from-pale-blue to-blue-100 rounded-3xl p-10 flex flex-col items-center justify-center min-h-[460px] relative overflow-hidden">
                {/* ECG background line */}
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <path
                    d="M0 100 L80 100 L100 50 L120 150 L140 80 L160 120 L180 100 L400 100"
                    stroke="#4caf82"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Center SVG */}
                <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="90" cy="90" r="80" fill="white" stroke="#e8f0f7" strokeWidth="2" />
                  <path d="M90 40 L90 140 M40 90 L140 90" stroke="#1a3c5e" strokeWidth="16" strokeLinecap="round" />
                  <circle cx="90" cy="90" r="80" stroke="#4caf82" strokeWidth="3" strokeDasharray="8 4" fill="none" opacity="0.5" />
                </svg>
                <p className="font-merriweather text-deep-blue font-bold text-xl mt-6 text-center">
                  Your Health Partner
                </p>
                <p className="text-gray-500 text-sm text-center mt-2">Available 6 days a week</p>

                {/* Floating stats */}
                <div className="absolute top-6 right-6 bg-white rounded-xl px-4 py-3 shadow-md">
                  <p className="text-xs text-gray-500">This Month</p>
                  <p className="font-bold text-deep-blue">148 Patients Served</p>
                </div>
                <div className="absolute bottom-6 left-6 bg-deep-blue rounded-xl px-4 py-3 shadow-md">
                  <p className="text-xs text-blue-300">Next Available</p>
                  <p className="font-bold text-white text-sm">Today, 2:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-soft-green via-[#3d9e72] to-[#2d8060] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-4">
          <h2 className="font-merriweather text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5">
            Ready to Take the Next Step<br className="hidden md:block" /> in Your Health?
          </h2>
          <p className="text-green-50 text-lg mb-10 max-w-xl mx-auto">
            Book your appointment today and let our expert team provide the personalised care you deserve.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/appointments"
              className="inline-flex items-center justify-center gap-2.5 bg-white text-soft-green px-9 py-4 rounded-full font-semibold text-base hover:bg-deep-blue hover:text-white transition-all duration-300 shadow-xl hover:scale-105"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </Link>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center justify-center gap-2.5 bg-white/15 text-white border border-white/30 px-9 py-4 rounded-full font-semibold text-base hover:bg-white/25 transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
