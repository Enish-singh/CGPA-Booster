import { Calculator } from 'lucide-react'

export function ResultCard({ title, emptyMessage, children }) {
  return (
    <section className="panel overflow-hidden" role="status">
      <h2 className="flex items-center gap-2.5 border-b border-slate-200 px-5 py-4 font-bold">
        <Calculator size={18} className="text-blue-700" aria-hidden="true" /> {title}
      </h2>
      <div className="p-5">
        {children || <p className="text-sm leading-6 text-slate-600">{emptyMessage}</p>}
      </div>
    </section>
  )
}

export function ResultNumber({ label, value, note }) {
  return (
    <div className="rounded-xl bg-blue-50 p-4">
      <dt className="text-sm font-semibold text-blue-900">{label}</dt>
      <dd className="mt-1 break-words text-3xl font-bold tracking-tight text-blue-800 tabular-nums">
        {value} <span className="text-sm font-medium text-slate-600">/ 10</span>
        {note && <p className="mt-1 text-sm leading-6 font-normal tracking-normal text-slate-700">{note}</p>}
      </dd>
    </div>
  )
}

export function ResultDetail({ label, value }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-slate-200 py-3 last:border-0 last:pb-0">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd className="min-w-0 break-words text-sm font-bold tabular-nums">{value}</dd>
    </div>
  )
}
