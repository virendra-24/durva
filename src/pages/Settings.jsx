import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Moon, Sun, Monitor, Zap, RotateCcw, Info } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import student from '../data/student.json'

export default function Settings() {
  const { settings, setSettings, resetProgress } = useApp()

  const themes = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ]

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      resetProgress()
    }
  }

  return (
    <>
      <Helmet>
        <title>Settings — Durva Revision</title>
      </Helmet>
      <div className="mb-8">
        <h1 className="section-title">Settings</h1>
        <p className="text-slate-500 mt-2">Customize your revision experience</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        {/* Profile */}
        <div className="glass-card p-6">
          <h2 className="font-semibold mb-4">Profile</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Name</span><span className="font-medium">{student.name}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Class</span><span className="font-medium">{student.class}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Board</span><span className="font-medium">{student.board}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Exam</span><span className="font-medium">{student.exam}</span></div>
          </div>
        </div>

        {/* Theme */}
        <div className="glass-card p-6">
          <h2 className="font-semibold mb-4">Theme</h2>
          <div className="grid grid-cols-3 gap-3">
            {themes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSettings({ theme: id })}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  settings.theme === id
                    ? 'border-primary bg-primary/5'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Animations */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-warning" />
              <div>
                <h2 className="font-semibold">Animations</h2>
                <p className="text-sm text-slate-500">Enable smooth transitions</p>
              </div>
            </div>
            <button
              onClick={() => setSettings({ animations: !settings.animations })}
              className={`w-12 h-7 rounded-full transition-colors relative ${
                settings.animations ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            >
              <span
                className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-transform ${
                  settings.animations ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Reset */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Reset Progress</h2>
              <p className="text-sm text-slate-500">Clear all revision progress and quiz history</p>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-danger hover:bg-red-100 dark:bg-red-950 transition-colors text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>

        <Link
          to="/about"
          className="glass-card p-6 flex items-center gap-3 hover:shadow-md transition-shadow block"
        >
          <Info className="w-5 h-5 text-primary" />
          <div>
            <h2 className="font-semibold">About</h2>
            <p className="text-sm text-slate-500">Learn more about Durva Revision</p>
          </div>
        </Link>
      </div>
    </>
  )
}
