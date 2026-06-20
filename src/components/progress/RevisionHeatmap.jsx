import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../hooks/useApp'

export default function RevisionHeatmap() {
  const { progress } = useApp()

  const days = useMemo(() => {
    const result = []
    const today = new Date()
    for (let i = 34; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toDateString()
      let activity = 0
      Object.values(progress).forEach((p) => {
        if (p.lastRevised && new Date(p.lastRevised).toDateString() === dateStr) {
          activity += (p.completed || 0) / 100
        }
      })
      result.push({ date, activity: Math.min(1, activity) })
    }
    return result
  }, [progress])

  const getColor = (activity) => {
    if (activity === 0) return 'bg-slate-100 dark:bg-slate-800'
    if (activity < 0.3) return 'bg-green-200 dark:bg-green-900'
    if (activity < 0.6) return 'bg-green-400 dark:bg-green-700'
    return 'bg-green-600 dark:bg-green-500'
  }

  return (
    <div className="glass-card p-5">
      <h3 className="font-semibold mb-4">Revision Heatmap</h3>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.01 }}
            className={`aspect-square rounded-md ${getColor(day.activity)}`}
            title={day.date.toLocaleDateString()}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 0.2, 0.5, 0.8].map((a, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${getColor(a)}`} />
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  )
}
