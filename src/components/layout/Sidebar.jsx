import { NavLink, useLocation } from 'react-router-dom'
import { Home, BookOpen, Bookmark, Search, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/subjects', icon: BookOpen, label: 'Subjects' },
  { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl h-screen sticky top-0">
      <div className="p-6">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
            D
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Durva Revision</h1>
            <p className="text-xs text-slate-500">SSC Board 2027</p>
          </div>
        </NavLink>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </NavLink>
          )
        })}
      </nav>

      <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10">
        <p className="text-xs text-slate-500 mb-1">Board Exam</p>
        <p className="font-semibold text-sm">March 2027</p>
      </div>
    </aside>
  )
}

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-slate-200 dark:border-slate-800">
      <div className="flex justify-around py-2">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 text-xs ${
                active ? 'text-primary' : 'text-slate-500'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'scale-110' : ''} transition-transform`} />
              {label}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
