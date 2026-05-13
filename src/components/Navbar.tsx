'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Heart } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/appointments', label: 'Appointments' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    let lastScrollY = 0

    const handleScroll = () => {
      const currentY = window.scrollY
      setHidden(currentY > lastScrollY && currentY > 160)
      setScrolled(currentY > 60)
      lastScrollY = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <motion.header
      variants={{ visible: { y: 0 }, hidden: { y: '-100%' } }}
      animate={hidden ? 'hidden' : 'visible'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-soft-green rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Heart className="w-4.5 h-4.5 text-white fill-white w-5 h-5" />
            </div>
            <div>
              <span
                className={`font-merriweather font-bold text-lg leading-none block transition-colors ${
                  scrolled ? 'text-deep-blue' : 'text-white'
                }`}
              >
                MedCare
              </span>
              <span
                className={`text-[10px] font-medium leading-none tracking-widest uppercase transition-colors ${
                  scrolled ? 'text-soft-green' : 'text-green-300'
                }`}
              >
                Clinic
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? scrolled
                      ? 'text-soft-green bg-soft-green/10'
                      : 'text-soft-green bg-white/10'
                    : scrolled
                    ? 'text-deep-blue hover:text-soft-green hover:bg-gray-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+1234567890"
              className={`hidden lg:flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled ? 'text-gray-600 hover:text-deep-blue' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-4 h-4" />
              +1 (234) 567-890
            </a>
            <Link
              href="/appointments"
              className="hidden md:inline-flex items-center gap-2 bg-soft-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#3d9e72] transition-all duration-200 shadow-lg shadow-green-900/20 hover:shadow-green-900/30 hover:scale-105"
            >
              Book Now
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className={`md:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-deep-blue hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-soft-green/10 text-soft-green'
                      : 'text-deep-blue hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-gray-100">
                <Link
                  href="/appointments"
                  className="flex items-center justify-center gap-2 bg-soft-green text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-deep-blue transition-colors w-full mt-2"
                >
                  Book Appointment
                </Link>
                <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center gap-2 text-deep-blue text-sm font-medium mt-3"
                >
                  <Phone className="w-4 h-4" /> +1 (234) 567-890
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
