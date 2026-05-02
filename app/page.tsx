'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { conference } from '@/data/content'
import { HiArrowRight, HiCalendarDays, HiMapPin } from 'react-icons/hi2'
import { HiOutlineDownload, HiOutlineExternalLink } from 'react-icons/hi'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden bg-hero-gradient">
        <div className="container relative z-10 grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-brand-blue/30 bg-white/50 px-5 py-3 backdrop-blur-md shadow-sm">
                <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
                <span className="text-sm font-bold text-brand-blue tracking-wide uppercase">International Conference 2026</span>
              </div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-tight text-brand-dark">
                AILGS-2026
              </h1>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-brand-blue via-blue-600 to-brand-red bg-clip-text text-transparent leading-snug">
                {conference.title}
              </h2>

              <p className="text-lg text-slate-600 font-medium max-w-2xl border-l-4 border-brand-blue pl-4">
                {conference.subtitle}
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="text-slate-600 text-lg leading-relaxed max-w-xl">
              {conference.shortDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row pt-4">
              <Link
                href={conference.abstractLink}
                target="_blank"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1"
              >
                Abstract Submission & Registration
                <HiArrowRight className="group-hover:translate-x-1 transition" />
              </Link>
              <Link
                href={conference.brochureFile}
                target="_blank"
                className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-800 shadow-sm hover:border-blue-200 hover:bg-blue-50 transition-all duration-300 hover:-translate-y-1"
              >
                <HiOutlineDownload className="w-5 h-5" />
                Download Brochure
              </Link>
            </motion.div>
            
            {/* Key Info */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 rounded-2xl border border-brand-blue/10 bg-white/60 p-4 backdrop-blur-sm shadow-sm">
                <div className="p-3 bg-light-blue rounded-xl text-brand-blue">
                  <HiCalendarDays className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Dates</p>
                  <p className="text-sm font-bold text-brand-dark">{conference.dates}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-brand-blue/10 bg-white/60 p-4 backdrop-blur-sm shadow-sm">
                <div className="p-3 bg-light-blue rounded-xl text-brand-blue">
                  <HiMapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase">Location</p>
                  <p className="text-sm font-bold text-brand-dark">{conference.mode}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-full min-h-[500px] rounded-[2rem] border-4 border-white/50 bg-white/20 p-2 backdrop-blur-xl shadow-2xl overflow-hidden"
          >
            <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden group">
              <Image
                src="/hero.png"
                alt="AI and Law concept"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="relative py-24 bg-white/40 backdrop-blur-sm border-y border-brand-blue/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-2">Conference Scope</h2>
            <h3 className="text-4xl sm:text-5xl font-black text-brand-dark mb-4">
              Six Core <span className="text-brand-blue">Sub-Themes</span>
            </h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive coverage of AI governance across constitutional, regulatory, and sectoral perspectives
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {conference.themes.map((theme, idx) => (
              <motion.div
                key={theme.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl border border-brand-blue/10 bg-white p-8 shadow-sm hover:shadow-xl hover:shadow-brand-blue/20 transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="text-8xl font-black text-brand-blue">{idx + 1}</span>
                </div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-light-blue text-brand-blue font-black text-xl mb-6 group-hover:scale-110 group-hover:bg-brand-blue group-hover:text-white transition-all">
                    0{idx + 1}
                  </div>
                  <h4 className="text-xl font-bold text-brand-dark mb-3 leading-tight group-hover:text-brand-blue transition">
                    {theme.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {theme.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About & Collaborators Condensed Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Background visual flair */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-gradient-to-l from-light-blue/50 to-transparent pointer-events-none" />
        
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex flex-col items-center justify-center h-full p-8 rounded-3xl bg-white shadow-xl border border-brand-blue/10 overflow-hidden"
          >
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Indexed Publication Support</p>
            <div className="relative w-full h-80 mb-6 group cursor-pointer hover:scale-105 transition-transform duration-500">
              <Image
                src="/janus.net.png"
                alt="Janus.net"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h3 className="text-4xl font-black text-brand-dark tracking-tight">JANUS.NET</h3>
            <p className="text-brand-blue font-bold mt-2 text-center text-lg">e-journal of International Relations (Scopus Indexed)</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 lg:pl-12"
          >
            <div>
              <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-2">Premium Academic Forum</h2>
              <h3 className="text-4xl font-black text-brand-dark mb-4">
                Collaborating Institutions
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Organised by the {conference.centreFullName}, bringing together top academic and research institutions globally.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {conference.institutions.map((inst, i) => (
                <Link
                  key={inst.name}
                  href={inst.link || '#'}
                  target="_blank"
                  className="group flex flex-col gap-3 p-4 rounded-xl border border-brand-blue/10 bg-white/60 hover:bg-white shadow-sm hover:shadow-md transition-all backdrop-blur-sm"
                >
                  <div className="relative h-32 w-full rounded-lg overflow-hidden bg-slate-100">
                    <Image
                      src={inst.image || `/broch pics/${(i % 16) + 1}.jpg`}
                      alt={inst.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-brand-dark text-sm">{inst.name}</h4>
                      <p className="text-xs font-semibold text-brand-blue">{inst.location}</p>
                    </div>
                    <HiOutlineExternalLink className="text-slate-400 group-hover:text-brand-blue flex-shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
            
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-bold hover:bg-blue-600 transition-colors shadow-md"
              >
                Read Full Details <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brochure Preview CTA Section */}
      <section className="relative py-24 bg-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero.png')] opacity-10 mix-blend-overlay bg-cover bg-center" />
        
        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl font-black mb-6">
              Ready to Shape the Future?
            </h2>
            <p className="text-xl text-blue-100 font-medium">
              Join leading scholars, researchers, and policy makers for three days of rigorous academic exchange on AI governance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              <Link
                href={conference.abstractLink}
                target="_blank"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-10 py-4 text-lg font-bold text-blue-900 shadow-xl hover:shadow-2xl hover:bg-slate-50 transition-all hover:-translate-y-1"
              >
                Register & Submit Abstract
                <HiArrowRight />
              </Link>
              <Link
                href={conference.brochureFile}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm px-10 py-4 text-lg font-bold text-white hover:bg-white/20 transition-all hover:-translate-y-1"
              >
                <HiOutlineDownload className="w-5 h-5" />
                View Full Brochure
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
