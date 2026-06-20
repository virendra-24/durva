import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Star, ChevronRight, BookOpen } from 'lucide-react'
import { ProgressBar } from '../progress/ProgressRing'
import { getDifficultyLabel, getDifficultyColor, formatRelativeDate } from '../../utils/helpers'
import { useApp } from '../../hooks/useApp'

export default function ChapterCard({ chapter, subjectId, subjectColor, index = 0 }) {
  const { getChapterProgress, favorites, toggleFavoriteChapter } = useApp()
  const progress = getChapterProgress(subjectId, chapter.id)
  const isFavorite = favorites.chapters.includes(`${subjectId}:${chapter.id}`)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 md:p-6 card-hover relative group"
    >
      <button
        onClick={(e) => {
          e.preventDefault()
          toggleFavoriteChapter(subjectId, chapter.id)
        }}
        className={`absolute top-4 right-4 p-2 rounded-lg transition-colors z-10 ${
          isFavorite ? 'text-amber-500' : 'text-slate-300 hover:text-amber-500 opacity-0 group-hover:opacity-100'
        } ${isFavorite ? 'opacity-100' : ''}`}
        aria-label="Favorite chapter"
      >
        <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
      </button>

      <Link to={`/subjects/${subjectId}/chapters/${chapter.id}`} className="block">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-gradient-to-r ${subjectColor} text-white`}>
            Ch {chapter.chapterNumber}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(chapter.difficulty)}`}>
            {getDifficultyLabel(chapter.difficulty)}
          </span>
        </div>

        <h3 className="text-lg font-bold mb-3 pr-8 group-hover:text-primary transition-colors">
          {chapter.title}
        </h3>

        <div className="flex flex-wrap gap-3 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {chapter.estimatedRevisionTime}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> {chapter.marksWeightage}
          </span>
        </div>

        <ProgressBar value={progress.completed || 0} label="Completed" color="bg-gradient-to-r from-primary to-secondary" />

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
          <span className="text-xs text-slate-400">
            Last revised: {formatRelativeDate(progress.lastRevised)}
          </span>
          <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  )
}
