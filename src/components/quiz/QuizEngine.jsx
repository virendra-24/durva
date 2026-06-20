import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react'
import MathRenderer from '../formula/MathRenderer'
import { useApp } from '../../hooks/useApp'

export default function QuizEngine({ mcqs, subjectId, chapterId, chapterTitle }) {
  const { saveQuizResult } = useApp()
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)

  const questions = useMemo(() => mcqs || [], [mcqs])

  const handleAnswer = (optionIndex) => {
    if (answers[current] !== undefined) return
    setAnswers((prev) => ({ ...prev, [current]: optionIndex }))
  }

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1)
    } else {
      finishQuiz()
    }
  }

  const finishQuiz = () => {
    setFinished(true)
    const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length
    const accuracy = Math.round((correct / questions.length) * 100)
    saveQuizResult({
      subjectId,
      chapterId,
      chapterTitle,
      accuracy,
      correct,
      total: questions.length,
      date: new Date().toISOString(),
      wrongIndices: questions
        .map((q, i) => (answers[i] !== q.correctIndex ? i : null))
        .filter((i) => i !== null),
    })
  }

  const reset = () => {
    setStarted(false)
    setCurrent(0)
    setAnswers({})
    setFinished(false)
  }

  const results = useMemo(() => {
    if (!finished) return null
    const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length
    return {
      correct,
      wrong: questions.length - correct,
      accuracy: Math.round((correct / questions.length) * 100),
    }
  }, [finished, questions, answers])

  if (!questions.length) {
    return <p className="text-slate-500 text-center py-8">No MCQs available for this chapter.</p>
  }

  if (!started) {
    return (
      <div className="text-center py-12">
        <Trophy className="w-12 h-12 text-primary mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Chapter Quiz</h3>
        <p className="text-slate-500 mb-6">{questions.length} questions · Test your knowledge</p>
        <button
          onClick={() => setStarted(true)}
          className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-semibold hover:opacity-90 transition-opacity"
        >
          Start Quiz
        </button>
      </div>
    )
  }

  if (finished && results) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="text-center py-8">
          <div className="text-6xl font-bold gradient-text mb-2">{results.accuracy}%</div>
          <p className="text-slate-500">Accuracy</p>
          <div className="flex justify-center gap-8 mt-6">
            <div className="text-center">
              <CheckCircle className="w-6 h-6 text-success mx-auto mb-1" />
              <span className="font-bold text-success">{results.correct}</span>
              <p className="text-xs text-slate-400">Correct</p>
            </div>
            <div className="text-center">
              <XCircle className="w-6 h-6 text-danger mx-auto mb-1" />
              <span className="font-bold text-danger">{results.wrong}</span>
              <p className="text-xs text-slate-400">Wrong</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold">Review Answers</h4>
          {questions.map((q, i) => {
            const isCorrect = answers[i] === q.correctIndex
            return (
              <div
                key={i}
                className={`p-4 rounded-xl border ${
                  isCorrect
                    ? 'border-green-200 bg-green-50 dark:bg-green-950/30'
                    : 'border-red-200 bg-red-50 dark:bg-red-950/30'
                }`}
              >
                <div className="flex items-start gap-2 mb-2">
                  {isCorrect ? (
                    <CheckCircle className="w-4 h-4 text-success shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-4 h-4 text-danger shrink-0 mt-1" />
                  )}
                  <MathRenderer content={q.question} />
                </div>
                {!isCorrect && q.explanation && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 ml-6">{q.explanation}</p>
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={reset}
          className="flex items-center gap-2 mx-auto px-6 py-3 bg-primary text-white rounded-xl font-medium"
        >
          <RotateCcw className="w-4 h-4" /> Retry Quiz
        </button>
      </motion.div>
    )
  }

  const q = questions[current]
  const selected = answers[current]

  return (
    <div>
      <div className="flex justify-between mb-6">
        <span className="text-sm text-slate-500">
          Question {current + 1} of {questions.length}
        </span>
        <div className="h-2 flex-1 mx-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden max-w-xs">
          <div
            className="h-full bg-primary rounded-full transition-all"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <div className="text-lg font-medium mb-6">
            <MathRenderer content={q.question} />
          </div>

          <div className="space-y-3">
            {q.options.map((option, i) => {
              let style = 'border-slate-200 dark:border-slate-700 hover:border-primary'
              if (selected !== undefined) {
                if (i === q.correctIndex) style = 'border-success bg-green-50 dark:bg-green-950/30'
                else if (i === selected) style = 'border-danger bg-red-50 dark:bg-red-950/30'
              } else if (selected === i) {
                style = 'border-primary bg-blue-50 dark:bg-blue-950/30'
              }

              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selected !== undefined}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${style}`}
                >
                  <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                  {option}
                </button>
              )
            })}
          </div>

          {selected !== undefined && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
              {q.explanation && (
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  {q.explanation}
                </p>
              )}
              <button
                onClick={next}
                className="w-full py-3 bg-primary text-white rounded-xl font-medium"
              >
                {current < questions.length - 1 ? 'Next Question' : 'See Results'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
