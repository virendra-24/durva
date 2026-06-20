import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Bookmark, Lightbulb, Star } from 'lucide-react'
import MathRenderer from '../formula/MathRenderer'
import { useApp } from '../../hooks/useApp'
import { getDifficultyLabel, getDifficultyColor } from '../../utils/helpers'

export default function QuestionCard({
  question,
  index,
  subjectId,
  chapterId,
  showStar = false,
  occurrences,
}) {
  const [revealed, setRevealed] = useState(false)
  const { addBookmark, removeBookmark, isBookmarked } = useApp()
  const bookmarkId = `question-${subjectId}-${chapterId}-${index}`
  const bookmarked = isBookmarked(bookmarkId)

  const toggleBookmark = () => {
    if (bookmarked) {
      removeBookmark(bookmarkId)
    } else {
      addBookmark({
        id: bookmarkId,
        type: 'question',
        title: question.question?.slice(0, 60) || 'Question',
        subjectId,
        chapterId,
        content: question.question,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-5 md:p-6 card-hover"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {question.difficulty && (
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${getDifficultyColor(question.difficulty)}`}>
              {getDifficultyLabel(question.difficulty)}
            </span>
          )}
          {question.marks && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-primary dark:bg-blue-950 font-medium">
              {question.marks} marks
            </span>
          )}
          {question.topic && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              {question.topic}
            </span>
          )}
          {showStar && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-950 flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" /> Very Important
            </span>
          )}
          {occurrences && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 dark:bg-purple-950">
              Repeated {occurrences}×
            </span>
          )}
        </div>
        <button
          onClick={toggleBookmark}
          className={`p-2 rounded-lg transition-colors shrink-0 ${
            bookmarked ? 'text-primary bg-blue-50 dark:bg-blue-950' : 'text-slate-400 hover:text-primary'
          }`}
          aria-label="Bookmark question"
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="text-base md:text-lg font-medium mb-4">
        <MathRenderer content={question.question} />
      </div>

      <button
        onClick={() => setRevealed(!revealed)}
        className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mb-4"
      >
        {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        {revealed ? 'Hide Solution' : 'Reveal Solution'}
      </button>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-700">
              {question.steps && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-500 mb-2">Steps</h4>
                  <div className="text-slate-700 dark:text-slate-300">
                    <MathRenderer content={question.steps} />
                  </div>
                </div>
              )}
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800">
                <h4 className="text-sm font-semibold text-success mb-1">Final Answer</h4>
                <MathRenderer content={question.answer} />
              </div>
              {question.examTip && (
                <div className="flex gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-sm">
                  <Lightbulb className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                  <span>{question.examTip}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
