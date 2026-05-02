import Link from 'next/link'
import { conference } from '@/data/content'

export default function AboutPage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-brand-blue font-bold">About the conference</p>
          <h1 className="text-4xl font-black text-brand-dark sm:text-5xl">AILGS-2026 Conference</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600 font-medium">{conference.about}</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-black text-brand-dark">Vision</h2>
            <p className="mt-4 text-slate-600 font-medium">{conference.vision}</p>
          </div>
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-black text-brand-dark">Purpose</h2>
            <p className="mt-4 text-slate-600 font-medium">{conference.purpose}</p>
          </div>
        </div>
        <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-black text-brand-dark">Conference frame</h2>
          <p className="mt-4 text-slate-600 font-medium">{conference.shortDescription}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {conference.institutions.map((institution) => (
              <span key={institution.name} className="rounded-full border border-brand-blue/20 bg-light-blue px-4 py-2 text-sm font-bold text-brand-blue shadow-sm">
                {institution.name}
              </span>
            ))}
          </div>
        </div>
        <Link href="/" className="inline-flex items-center text-sm font-bold text-brand-blue transition hover:text-blue-700">
          ← Back to homepage
        </Link>
      </div>
    </section>
  )
}
