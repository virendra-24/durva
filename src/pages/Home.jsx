import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Target, TrendingUp, Sparkles } from 'lucide-react'
import student from '../data/student.json'
import quotes from '../data/quotes.json'
import { getGreeting, getQuoteOfDay } from '../utils/helpers'
import { getAllSubjects } from '../data/subjects'
import { useApp } from '../hooks/useApp'
import ExamCountdown from '../components/countdown/ExamCountdown'
import SubjectCard from '../components/cards/SubjectCard'
import { ProgressBar } from '../components/progress/ProgressRing'
import RevisionHeatmap from '../components/progress/RevisionHeatmap'
import { getChapter } from '../data/subjects'

export default function Home() {
  const { recent, daily, getWeakTopics, getSubjectStats } = useApp()
  const subjects = getAllSubjects()
  const greeting = getGreeting()
  const quote = getQuoteOfDay(quotes)
  const weakTopics = getWeakTopics()
  const dailyProgress = Math.min(100, Math.round((daily.minutes / student.dailyTargetMinutes) * 100))

  const overallProgress = subjects.reduce((acc, s) => acc + getSubjectStats(s).completed, 0) / (subjects.length || 1)

  const continueChapter = recent[0]
  const continueSubject = continueChapter ? getChapter(continueChapter.subjectId, continueChapter.chapterId) : null

  return (
    <>
      <Helmet>
        <title>Home — Durva Revision</title>
      </Helmet>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-secondary p-8 md:p-12 text-white mb-8"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-blue-100 text-lg mb-2"
          >
            {greeting} {student.firstName} 🌸
          </motion.p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Ready to revise today?
          </h1>
          <p className="text-blue-100 max-w-xl mb-6 italic">&ldquo;{quote}&rdquo;</p>

          {continueChapter && continueSubject && (
            <Link
              to={`/subjects/${continueChapter.subjectId}/chapters/${continueChapter.chapterId}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-2xl font-semibold hover:bg-blue-50 transition-colors"
            >
              Continue Studying
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </motion.section>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <div className="lg:col-span-2">
          <ExamCountdown />
        </div>
        <div className="space-y-4">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Overall Progress</h3>
            </div>
            <div className="text-4xl font-bold gradient-text mb-2">{Math.round(overallProgress)}%</div>
            <ProgressBar value={Math.round(overallProgress)} color="bg-gradient-to-r from-primary to-secondary" />
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-secondary" />
              <h3 className="font-semibold">Daily Target</h3>
            </div>
            <p className="text-sm text-slate-500 mb-2">
              {daily.minutes} / {student.dailyTargetMinutes} minutes
            </p>
            <ProgressBar value={dailyProgress} color="bg-secondary" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <RevisionHeatmap />
        <div className="glass-card p-5">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-warning" /> Recent Chapters
          </h3>
          {recent.length === 0 ? (
            <p className="text-slate-500 text-sm">Start revising to see recent chapters here.</p>
          ) : (
            <div className="space-y-2">
              {recent.slice(0, 5).map((r) => (
                <Link
                  key={r.key}
                  to={`/subjects/${r.subjectId}/chapters/${r.chapterId}`}
                  className="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <p className="font-medium text-sm">{r.title}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {weakTopics.length > 0 && (
        <div className="glass-card p-5 mb-8 border-l-4 border-warning">
          <h3 className="font-semibold mb-3">Weak Topics</h3>
          <div className="flex flex-wrap gap-2">
            {weakTopics.map((w) => {
              const ch = getChapter(w.subjectId, w.chapterId)
              return (
                <Link
                  key={`${w.subjectId}:${w.chapterId}`}
                  to={`/subjects/${w.subjectId}/chapters/${w.chapterId}`}
                  className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950 text-sm hover:bg-amber-100"
                >
                  {ch?.title || w.chapterId} ({w.score}%)
                </Link>
              )
            })}
          </div>
        </div>
      )}

      <section>
        <h2 className="section-title mb-6">Your Subjects</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject, i) => (
            <SubjectCard key={subject.id} subject={subject} index={i} />
          ))}
          {/* Placeholder for upcoming subjects */}
          {['Geometry', 'Science 1', 'Science 2', 'English', 'Marathi', 'Hindi', 'History', 'Geography'].map(
            (name) => (
              <div key={name} className="glass-card p-6 opacity-50">
                <h3 className="font-bold">{name}</h3>
                <p className="text-sm text-slate-400 mt-2">Coming soon</p>
              </div>
            )
          )}
        </div>
      </section>
    </>
  )
}
