import { ErrorMessage } from './Feedback'

export default function SessionError({ message, onRetry }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
      <section className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">Unable to verify your session</h1>
        <ErrorMessage>{message}</ErrorMessage>
        <button className="button-secondary" type="button" onClick={onRetry}>
          Try again
        </button>
      </section>
    </main>
  )
}
