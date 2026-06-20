import { Outlet } from 'react-router-dom'
import Sidebar, { BottomNav } from './Sidebar'
import FloatingSearch from './FloatingSearch'

export default function AppLayout() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 glass border-b border-slate-200/60 dark:border-slate-800/60 px-4 md:px-8 py-4 flex items-center justify-between lg:justify-end">
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
              D
            </div>
            <span className="font-bold">Durva Revision</span>
          </div>
          <FloatingSearch />
        </header>
        <main className="flex-1 p-4 md:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
