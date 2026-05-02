import Link from 'next/link'
import { conference } from '@/data/content'

export default function ThemesPage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-brand-blue font-bold">Themes</p>
          <h1 className="text-4xl font-black text-brand-dark sm:text-5xl">Sub-themes and research strands</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600 font-medium">AILGS-2026 presents a multidisciplinary agenda across constitutional, regulatory, sectoral and sustainability perspectives.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {conference.themes.map((theme, idx) => (
            <div key={theme.id} className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-black text-brand-blue">{idx + 1}</span>
              </div>
              <p className="text-xl font-black text-brand-dark mb-2 relative z-10">{theme.title}</p>
              <p className="text-slate-600 text-sm font-medium relative z-10">{theme.description}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[32px] border border-brand-blue/20 bg-light-blue/50 p-8 text-slate-700 font-medium shadow-sm">
          <p>
            Each theme is crafted to support legal scholarship, policy dialogues and sectoral impact studies. Conference sessions will align with these six strands to support rigorous academic exchange.
          </p>
        </div>
        <Link href="/" className="inline-flex items-center text-sm font-bold text-brand-blue transition hover:text-blue-700">
          ← Back to homepage
        </Link>
      </div>
    </section>
  )
}
