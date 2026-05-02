import Link from 'next/link'
import { conference } from '@/data/content'

export default function BrochurePage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-electric">Brochure</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">View the official conference brochure</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-300">Access the full AILGS-2026 brochure online for complete details on themes, organisers, submission instructions and registration.</p>
        </div>
        <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glow">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/80">
            <iframe
              src={conference.brochureFile}
              title="Conference brochure"
              className="h-[720px] w-full border-0"
            />
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href={conference.brochureFile}
              target="_blank"
              className="rounded-full bg-electric px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-electric/90"
            >
              Download brochure
            </Link>
            <Link href="/registration" className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Registration details
            </Link>
          </div>
        </div>
        <Link href="/" className="inline-flex items-center text-sm font-semibold text-electric transition hover:text-white">
          ← Back to homepage
        </Link>
      </div>
    </section>
  )
}
