export function ErrorMessage({ children, onDismiss }) {
  if (!children) return null

  return (
    <div
      className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      role="alert"
    >
      <span>{children}</span>
      {onDismiss && (
        <button
          className="rounded p-0.5 text-red-500 hover:bg-red-100"
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  )
}

export function SuccessMessage({ children }) {
  if (!children) return null

  return (
    <div
      className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
      role="status"
    >
      {children}
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <span className="text-xl" aria-hidden="true">+</span>
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
