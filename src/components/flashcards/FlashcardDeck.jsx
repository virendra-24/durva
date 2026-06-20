import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw } from 'lucide-react'
import MathRenderer from '../formula/MathRenderer'

export default function FlashcardDeck({ cards }) {
  const [order, setOrder] = useState(() => cards?.map((_, i) => i) || [])
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const activeCard = cards?.[order[current]]

  const shuffle = () => {
    const shuffled = [...order].sort(() => Math.random() - 0.5)
    setOrder(shuffled)
    setCurrent(0)
    setFlipped(false)
  }

  const next = () => {
    setFlipped(false)
    setCurrent((c) => (c + 1) % order.length)
  }

  const prev = () => {
    setFlipped(false)
    setCurrent((c) => (c - 1 + order.length) % order.length)
  }

  if (!cards?.length) {
    return <p className="text-slate-500 text-center py-8">No flashcards available for this chapter.</p>
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-slate-500">
          {current + 1} / {order.length}
        </span>
        <button
          onClick={shuffle}
          className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
        >
          <Shuffle className="w-4 h-4" /> Shuffle
        </button>
      </div>

      <div
        className="perspective-1000 cursor-pointer"
        onClick={() => setFlipped(!flipped)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
        aria-label="Flip flashcard"
      >
        <motion.div
          className="relative w-full min-h-[240px]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center text-center backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="text-xs uppercase tracking-wider text-primary mb-4">Question</span>
            <div className="text-lg font-medium">
              <MathRenderer content={activeCard.front} />
            </div>
            <p className="text-xs text-slate-400 mt-6">Tap to flip</p>
          </div>
          <div
            className="absolute inset-0 glass-card p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-xs uppercase tracking-wider text-secondary mb-4">Answer</span>
            <div className="text-lg font-medium">
              <MathRenderer content={activeCard.back} />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={prev}
          className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setFlipped(false)}
          className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          aria-label="Reset flip"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="p-3 rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors"
          aria-label="Next card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
