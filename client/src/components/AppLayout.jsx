import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../context/useAuth'
import Icon from './Icon'
import { ErrorMessage } from './Feedback'
import { getErrorMessage } from '../services/api'

const navigation = [
  { label: 'Dashboard', path: '/dashboard', icon: 'grid' },
  { label: 'Applications', path: '/applications', icon: 'briefcase' },
]

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-sm shadow-blue-600/20">
        A
      </div>
      <div>
        <p className="text-base font-bold tracking-tight text-slate-900">ApplyTrack</p>
        <p className="text-xs text-slate-500">Career workspace</p>
      </div>
    </div>
  )
}

export default function AppLayout() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [logoutError, setLogoutError] = useState('')

  const closeMenu = () => setMenuOpen(false)
  const signOut = async () => {
    setLogoutError('')
    try {
      await logout()
      navigate('/login', { replace: true })
    } catch (error) {
      setLogoutError(getErrorMessage(error, 'Could not sign out. Please try again.'))
    }
  }

  const pageTitle =
    navigation.find(({ path }) => location.pathname.startsWith(path))?.label ||
    'ApplyTrack'

  return (
    <div className="min-h-screen bg-slate-50">
      {menuOpen && (
        <button
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform duration-200 lg:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-1">
          <Brand />
          <button
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>

        <p className="mb-3 mt-10 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
          Workspace
        </p>
        <nav className="space-y-1" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon name={item.icon} size={19} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
          <p className="text-sm font-semibold text-slate-900">Keep moving forward</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Every application is a step closer to your next opportunity.
          </p>
        </div>
        <button
          className="mt-5 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          type="button"
          onClick={signOut}
        >
          <Icon name="logout" size={19} />
          Sign out
        </button>
        <ErrorMessage>{logoutError}</ErrorMessage>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" />
            </button>
            <div>
              <p className="text-xs font-medium text-slate-500">Workspace</p>
              <h1 className="text-sm font-bold text-slate-900">{pageTitle}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-500">Personal workspace</p>
            </div>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700"
              aria-label={`Signed in as ${user?.name}`}
              title={user?.name}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
