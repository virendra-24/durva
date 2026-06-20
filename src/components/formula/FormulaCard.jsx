import { motion } from 'framer-motion'
import { Copy, Check, Star, Heart } from 'lucide-react'
import { useState } from 'react'
import MathRenderer from './MathRenderer'
import { useApp } from '../../hooks/useApp'

export default function FormulaCard({ formula, index, subjectId, chapterId, chapterTitle }) {
  const [copied, setCopied] = useState(false)
  const { favorites, toggleFavoriteFormula } = useApp()
  const formulaId = `${subjectId}:${chapterId}:formula:${index}`
  const isFavorite = favorites.formulas.includes(formulaId)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formula.plain || formula.latex)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="glass-card p-6 card-hover group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="text-xl md:text-2xl font-medium overflow-x-auto">
            <MathRenderer content={formula.latex} />
          </div>
          {formula.plain && (
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{formula.plain}</p>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => toggleFavoriteFormula(formulaId)}
            className={`p-2 rounded-xl transition-colors ${
              isFavorite
                ? 'text-amber-500 bg-amber-50 dark:bg-amber-950'
                : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            aria-label="Favorite formula"
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl text-slate-400 hover:text-primary hover:bg-blue-50 dark:hover:bg-blue-950 transition-colors"
            aria-label="Copy formula"
          >
            {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
      {chapterTitle && (
        <p className="mt-4 text-xs text-slate-400 flex items-center gap-1">
          <Heart className="w-3 h-3" /> {chapterTitle}
        </p>
      )}
    </motion.div>
  )
}
