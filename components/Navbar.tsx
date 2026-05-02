'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { conference } from '@/data/content'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Themes', href: '/themes' },
  { label: 'Brochure', href: conference.brochureFile, target: '_blank' }
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-brand-blue/10 backdrop-blur-xl bg-white/80 shadow-sm"
    >
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-black tracking-widest text-brand-dark hover:text-brand-blue transition">
          AILGS<span className="text-brand-blue">-2026</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden gap-2 lg:flex items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={item.target || '_self'}
              className={`px-4 py-2 text-sm font-bold rounded-full transition-all ${
                pathname === item.href
                  ? 'bg-light-blue text-brand-blue'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-brand-dark'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href={conference.abstractLink}
          target="_blank"
          className="hidden lg:inline-flex rounded-full bg-slate-900 px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:-translate-y-0.5"
        >
          Submit & Register
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-brand-dark hover:bg-slate-100 rounded-lg transition"
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-brand-blue/10 bg-white/95 backdrop-blur-xl"
          >
            <nav className="container flex flex-col gap-2 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  target={item.target || '_self'}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 font-bold rounded-lg transition ${
                    pathname === item.href
                      ? 'bg-light-blue text-brand-blue'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={conference.abstractLink}
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="mt-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-bold text-white text-center shadow-md active:scale-95 transition-transform"
              >
                Submit & Register
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
