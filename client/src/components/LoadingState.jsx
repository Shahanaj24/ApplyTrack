export default function LoadingState({ label = 'Loading...' }) {
  return (
    <div
      className="flex min-h-56 items-center justify-center gap-3 text-sm font-medium text-slate-500"
      role="status"
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
      {label}
    </div>
  )
}
