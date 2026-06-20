import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calculator, Shapes, FlaskConical, BookOpen, Globe, Map, Languages, History } from 'lucide-react'
import { getSubjectColorClass, getSubjectIconColor } from '../../data/subjects'
import { ProgressBar } from '../progress/ProgressRing'
import { useApp } from '../../hooks/useApp'

const ICON_MAP = {
  calculator: Calculator,
  shapes: Shapes,
  flask: FlaskConical,
  book: BookOpen,
  globe: Globe,
  map: Map,
  languages: Languages,
  history: History,
}

export default function SubjectCard({ subject, index = 0 }) {
  const { getSubjectStats } = useApp()
  const stats = getSubjectStats(subject)
  const Icon = ICON_MAP[subject.icon] || BookOpen
  const gradient = subject.gradient || getSubjectColorClass(subject.color)
  const iconStyle = getSubjectIconColor(subject.color)
  const isAvailable = subject.chapters?.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={`glass-card overflow-hidden card-hover ${!isAvailable ? 'opacity-60' : ''}`}
    >
      <Link to={isAvailable ? `/subjects/${subject.id}` : '#'} className="block">
        <div className={`h-2 bg-gradient-to-r ${gradient}`} />
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl ${iconStyle}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg mb-1">{subject.shortName || subject.name}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{subject.description}</p>
            </div>
          </div>

          {isAvailable ? (
            <div className="mt-5 space-y-3">
              <ProgressBar value={stats.completed} label="Progress" color={`bg-gradient-to-r ${gradient}`} />
              <div className="flex justify-between text-xs text-slate-400">
                <span>{subject.chapters.length} chapters</span>
                <span>{stats.revision}% revised</span>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-xs text-slate-400 italic">Coming soon</p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
