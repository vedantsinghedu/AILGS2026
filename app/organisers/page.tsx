import Link from 'next/link'
import { conference } from '@/data/content'

export default function OrganisersPage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-electric">Organisers</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Conference leadership & collaborators</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">This conference is presented by a leading academic consortium of law, technology and policy institutions.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {conference.organisers.map((group) => (
            <div key={group.title} className="rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-glow">
              <h2 className="text-xl font-semibold text-white">{group.title}</h2>
              <ul className="mt-5 space-y-3 text-slate-300">
                {group.items.map((item) => (
                  <li key={item} className="leading-7">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-slate-300 shadow-glow">
          <p>
            The names of convenors, committee members and academic partners are published in the official conference brochure. Download the brochure for full governance details.
          </p>
        </div>
        <Link href="/" className="inline-flex items-center text-sm font-semibold text-electric transition hover:text-white">
          ← Back to homepage
        </Link>
      </div>
    </section>
  )
}
