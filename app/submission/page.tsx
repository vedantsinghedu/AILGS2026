import Link from 'next/link'
import { conference } from '@/data/content'

export default function SubmissionPage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-brand-blue font-bold">Submission & Registration</p>
          <h1 className="text-4xl font-black text-brand-dark sm:text-5xl">Abstract submission guidelines</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600 font-medium">Submit your abstract using the official conference submission form and follow the brochure’s academic formatting requirements.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-black text-brand-dark">Guidelines</h2>
            <p className="mt-4 text-slate-600 font-medium">{conference.submission.description}</p>
            <ul className="mt-4 list-disc pl-5 text-slate-600 font-medium space-y-2">
              {conference.submission.guidelines.map((guideline, idx) => (
                <li key={idx}>{guideline}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-black text-brand-dark">Eligibility</h2>
            <p className="mt-4 text-slate-600 font-medium">{conference.submission.eligibility}</p>
          </div>
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-8 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-black text-brand-dark">Formatting</h2>
            <p className="mt-4 text-slate-600 font-medium">{conference.submission.formatting}</p>
          </div>
        </div>
        <div className="rounded-[32px] border border-brand-blue/20 bg-light-blue/50 p-8 text-slate-700 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-blue font-bold">Official abstract submission</p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link
              href={conference.abstractLink}
              target="_blank"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700"
            >
              Open Submission & Registration Form
            </Link>
            <Link href={conference.brochureFile} target="_blank" className="rounded-full border-2 border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50">
              Download Brochure
            </Link>
          </div>
        </div>
        <Link href="/" className="inline-flex items-center text-sm font-bold text-brand-blue transition hover:text-blue-700">
          ← Back to homepage
        </Link>
      </div>
    </section>
  )
}
