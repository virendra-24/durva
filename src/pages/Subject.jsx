import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getSubject, getSubjectColorClass } from '../data/subjects'
import { useApp } from '../hooks/useApp'
import ChapterCard from '../components/cards/ChapterCard'
import ProgressRing from '../components/progress/ProgressRing'

export default function Subject() {
  const { subjectId } = useParams()
  const subject = getSubject(subjectId)
  const { getSubjectStats } = useApp()

  if (!subject) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Subject not found</h1>
      </div>
    )
  }

  const stats = getSubjectStats(subject)
  const gradient = subject.gradient || getSubjectColorClass(subject.color)

  return (
    <>
      <Helmet>
        <title>{subject.name} — Durva Revision</title>
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl bg-gradient-to-r ${gradient} p-8 md:p-12 text-white mb-8`}
      >
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{subject.name}</h1>
        <p className="text-white/80 max-w-2xl">{subject.description}</p>
        <div className="flex flex-wrap gap-4 mt-6 text-sm">
          <span className="px-3 py-1 rounded-full bg-white/20">{subject.chapters.length} Chapters</span>
          <span className="px-3 py-1 rounded-full bg-white/20">{subject.totalMarks} Marks</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-4 flex flex-col items-center">
          <ProgressRing value={stats.completed} label="Completion" color="#2563EB" />
        </div>
        <div className="glass-card p-4 flex flex-col items-center">
          <ProgressRing value={stats.revision} label="Revision" color="#06B6D4" />
        </div>
        <div className="glass-card p-4 flex flex-col items-center">
          <ProgressRing value={stats.quiz} label="Quiz Score" color="#22C55E" />
        </div>
        <div className="glass-card p-4 flex flex-col items-center">
          <ProgressRing value={stats.formulaMastery} label="Formulas" color="#F59E0B" />
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">Chapters</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {subject.chapters.map((chapter, i) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              subjectId={subject.id}
              subjectColor={gradient}
              index={i}
            />
          ))}
        </div>
      </div>
    </>
  )
}
