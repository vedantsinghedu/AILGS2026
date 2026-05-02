import Link from 'next/link'
import { conference } from '@/data/content'

export default function RegistrationPage() {
  return (
    <section className="py-20">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-brand-blue font-bold">Registration</p>
          <h1 className="text-4xl font-black text-brand-dark sm:text-5xl">Registration and payment</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600 font-medium">Secure your participation in AILGS-2026 by reviewing the conference fee guidance and payment process below.</p>
        </div>
        <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-black text-brand-dark">Fees overview</h2>
          <p className="mt-3 text-slate-600 font-medium">{conference.registration.intro}</p>
          <div className="mt-8 overflow-hidden rounded-3xl border border-brand-blue/10 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm text-slate-700 font-medium">
              <thead className="bg-light-blue text-brand-blue font-bold">
                <tr>
                  <th className="px-4 py-4 border-b border-brand-blue/10">Category</th>
                  <th className="px-4 py-4 border-b border-brand-blue/10">Indian (Sole)</th>
                  <th className="px-4 py-4 border-b border-brand-blue/10">Indian (Joint)</th>
                  <th className="px-4 py-4 border-b border-brand-blue/10">Foreign (Sole)</th>
                  <th className="px-4 py-4 border-b border-brand-blue/10">Foreign (Joint)</th>
                </tr>
              </thead>
              <tbody>
                {conference.registration.fees.map((fee) => (
                  <tr key={fee.name} className="border-t border-brand-blue/10 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-4 text-brand-dark">{fee.name}</td>
                    <td className="px-4 py-4 font-bold text-brand-blue">{fee.soleIndian}</td>
                    <td className="px-4 py-4 font-bold text-brand-blue">{fee.jointIndian}</td>
                    <td className="px-4 py-4 font-bold text-brand-blue">{fee.soleForeign}</td>
                    <td className="px-4 py-4 font-bold text-brand-blue">{fee.jointForeign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm uppercase tracking-[0.24em] text-blue-600 font-bold mb-4">Make a Payment</p>
            <p className="mb-6">{conference.registration.paymentNote}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={conference.abstractLink}
                target="_blank"
                className="inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700"
              >
                Go to Registration Form
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-brand-blue/10 bg-white/80 backdrop-blur-sm p-10 text-center shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-blue font-bold">Scan to pay</p>
            <div className="mx-auto mt-6 inline-flex h-56 w-56 items-center justify-center rounded-3xl border border-brand-blue/10 bg-white shadow-sm">
              <img src="/qr-code.svg" alt="Payment QR code" className="h-44 w-44 mix-blend-multiply" />
            </div>
          </div>
        </div>
        <Link href={conference.brochureFile} target="_blank" className="inline-flex items-center text-sm font-bold text-brand-blue transition hover:text-blue-700">
          Download brochure for full registration details
        </Link>
        <div className="mt-2">
          <Link href="/" className="inline-flex items-center text-sm font-bold text-brand-blue transition hover:text-blue-700">
            ← Back to homepage
          </Link>
        </div>
      </div>
    </section>
  )
}
