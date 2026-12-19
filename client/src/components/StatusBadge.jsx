const statusStyles = {
  Saved: 'bg-slate-100 text-slate-700 ring-slate-200',
  Applied: 'bg-blue-50 text-blue-700 ring-blue-200',
  Interviewing: 'bg-violet-50 text-violet-700 ring-violet-200',
  Offer: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[status] || statusStyles.Saved}`}
    >
      {status}
    </span>
  )
}
