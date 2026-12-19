import { Link } from 'react-router-dom'

export default function AuthLayout({ eyebrow, title, description, children }) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 p-12 text-white lg:flex xl:p-16">
        <Link to="/login" className="inline-flex w-fit items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl font-bold">
            A
          </span>
          <span className="text-lg font-bold tracking-tight">ApplyTrack</span>
        </Link>
        <div className="max-w-lg pb-12">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-200">
            A clearer path to your next role
          </p>
          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight">
            Make your job search feel more manageable.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-blue-100">
            Keep your applications in one calm, organized workspace and focus
            on what comes next.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm text-blue-100">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
              <span className="text-xs">✓</span>
            </span>
            Private to you. Organized around your goals.
          </div>
        </div>
        <p className="text-xs text-blue-200/80">
          ApplyTrack · Your career, in progress
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-slate-900 lg:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              A
            </span>
            ApplyTrack
          </Link>
          <p className="text-sm font-semibold text-blue-700">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </main>
  )
}
