import Link from 'next/link'
import { Heart, Phone, Mail, MapPin } from 'lucide-react'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/appointments', label: 'Appointments' },
  { href: '/contact', label: 'Contact' },
]

const serviceLinks = [
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Dermatology',
  'Orthopedics',
  'Nutrition & Diet',
]

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <button className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-soft-green transition-all duration-200 hover:scale-110 text-white">
      {children}
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="bg-deep-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-5 group w-fit">
              <div className="w-9 h-9 bg-soft-green rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <span className="font-merriweather font-bold text-lg leading-none block">MedCare</span>
                <span className="text-[10px] text-green-400 tracking-widest uppercase leading-none">Clinic</span>
              </div>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Providing compassionate, expert medical care to our community. Your health is our mission and your well-being is our passion.
            </p>
            <div className="flex gap-2.5">
              {/* Facebook */}
              <SocialIcon>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialIcon>
              {/* Twitter/X */}
              <SocialIcon>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </SocialIcon>
              {/* Instagram */}
              <SocialIcon>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </SocialIcon>
              {/* LinkedIn */}
              <SocialIcon>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-200 hover:text-soft-green transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-soft-green/50 group-hover:bg-soft-green transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-base mb-5 text-white">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-blue-200 hover:text-soft-green transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-soft-green/50 group-hover:bg-soft-green transition-colors" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base mb-5 text-white">Contact Us</h4>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-soft-green" />
                </div>
                <span className="text-blue-200 text-sm leading-relaxed">
                  123 Medical Center Drive,<br />Health City, HC 45678
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-soft-green" />
                </div>
                <a href="tel:+1234567890" className="text-blue-200 text-sm hover:text-soft-green transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-soft-green" />
                </div>
                <a href="mailto:info@medcare.com" className="text-blue-200 text-sm hover:text-soft-green transition-colors">
                  info@medcare.com
                </a>
              </li>
            </ul>

            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-white text-sm font-semibold mb-2">Clinic Hours</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Mon – Fri</span>
                  <span className="text-blue-100">8:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Saturday</span>
                  <span className="text-blue-100">9:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-300">Sunday</span>
                  <span className="text-soft-green">Emergency Only</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-sm">
            © {new Date().getFullYear()} MedCare Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-blue-300 hover:text-soft-green text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-blue-300 hover:text-soft-green text-sm transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-blue-300 hover:text-soft-green text-sm transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
