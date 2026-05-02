'use client'

import { motion } from 'framer-motion'
import { conference } from '@/data/content'

export function Footer() {
  return (
    <motion.footer
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white border-t border-brand-blue/10 py-16"
    >
      <div className="container grid gap-12 md:grid-cols-3">
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">Quick Links</p>
          <ul className="space-y-2 text-sm text-slate-600 font-medium">
            <li><a href="/" className="hover:text-brand-blue transition">Home</a></li>
            <li><a href="/about" className="hover:text-brand-blue transition">About</a></li>
            <li><a href="/themes" className="hover:text-brand-blue transition">Themes</a></li>
            <li><a href={conference.abstractLink} target="_blank" className="hover:text-brand-blue transition">Submit & Register</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">Contact</p>
          <div className="space-y-2 text-sm text-slate-600">
            <p className="font-bold text-brand-dark">{conference.centreFullName}</p>
            <p>{conference.location}</p>
            <p>Email: <a href={`mailto:${conference.contact.email}`} className="text-brand-blue hover:underline font-bold">{conference.contact.email}</a></p>
            <p>Phone: <a href={`tel:${conference.contact.phone}`} className="text-brand-blue hover:underline font-bold">{conference.contact.phone}</a></p>
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-blue">Conference</p>
          <div className="space-y-2 text-sm text-slate-600">
            <p><strong className="text-brand-dark">Dates:</strong> {conference.dates}</p>
            <p><strong className="text-brand-dark">Mode:</strong> {conference.mode}</p>
            <p><strong className="text-brand-dark">Location:</strong> {conference.location}</p>
            <p><strong className="text-brand-dark">Publication:</strong> Janus.net (SCOPUS)</p>
          </div>
        </div>
      </div>
      <div className="container mt-12 border-t border-brand-blue/10 pt-8 text-center text-sm font-medium text-slate-500">
        <p>© 2026 AILGS-2026 Conference. All rights reserved. Bennett University, Greater Noida.</p>
      </div>
    </motion.footer>
  )
}
