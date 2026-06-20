import { useState } from 'react'
import SummaryCard from '../summary/SummaryCard'
import FormulaList from '../formula/FormulaList'
import QuestionCard from '../cards/QuestionCard'
import { Zap, AlertTriangle, CheckSquare, Star } from 'lucide-react'
import MathRenderer from '../formula/MathRenderer'

export default function LastMinuteRevision({ chapter, subjectId }) {
  const topQuestions = (chapter.mostImportantQuestions || []).slice(0, 10)

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 text-primary font-medium text-sm mb-4">
          <Zap className="w-4 h-4" /> One Minute Revision
        </div>
        <h2 className="section-title">Last Minute Revision</h2>
        <p className="text-slate-500 mt-2">Quick recap before your exam</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <SummaryCard
          title="Remember These"
          icon={CheckSquare}
          items={chapter.lastMinuteRevision}
          type="success"
        />
        <SummaryCard
          title="Don't Forget"
          icon={AlertTriangle}
          items={chapter.commonMistakes}
          type="warning"
        />
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" /> Formula Sheet
        </h3>
        <FormulaList
          formulas={chapter.allImportantFormulas}
          subjectId={subjectId}
          chapterId={chapter.id}
        />
      </div>

      {chapter.revisionChecklist && (
        <SummaryCard title="Revision Checklist" icon={CheckSquare} items={chapter.revisionChecklist} type="info" />
      )}

      <div>
        <h3 className="font-semibold text-lg mb-4">Top Questions</h3>
        <div className="space-y-4">
          {topQuestions.map((q, i) => (
            <QuestionCard
              key={i}
              question={q}
              index={i}
              subjectId={subjectId}
              chapterId={chapter.id}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function PYQSection({ questions }) {
  if (!questions?.length) return null

  const byYear = questions.reduce((acc, q) => {
    const year = q.year || 'Other'
    if (!acc[year]) acc[year] = []
    acc[year].push(q)
    return acc
  }, {})

  const years = Object.keys(byYear).sort((a, b) => b - a)

  return (
    <div className="space-y-8">
      {years.map((year) => (
        <div key={year}>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-primary/10 text-primary">{year}</span>
            <span className="text-slate-400 text-sm font-normal">{byYear[year].length} questions</span>
          </h3>
          <div className="space-y-4">
            {byYear[year].map((q, i) => (
              <PYQCard key={i} question={q} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function PYQCard({ question }) {
  const [revealed, setRevealed] = useState(false)
  // Need useState import at top - fix in file

  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap gap-2 mb-3">
        {question.marks && (
          <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-primary">{question.marks} marks</span>
        )}
        {question.difficulty && (
          <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">{question.source}</span>
        )}
        {question.frequency > 1 && (
          <span className="text-xs px-2 py-1 rounded-full bg-purple-50 text-purple-600">
            Frequency: {question.frequency}
          </span>
        )}
      </div>
      <MathRenderer content={question.question} className="text-base font-medium block mb-3" />
      <button
        onClick={() => setRevealed(!revealed)}
        className="text-sm text-primary font-medium"
      >
        {revealed ? 'Hide Solution' : 'Show Solution'}
      </button>
      {revealed && (
        <div className="mt-3 p-3 rounded-xl bg-green-50 dark:bg-green-950/30">
          <MathRenderer content={question.answer} />
        </div>
      )}
    </div>
  )
}

// Fix - add useState import
