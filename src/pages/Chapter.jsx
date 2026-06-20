import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BookOpen, Calculator, HelpCircle, Brain, Layers, Clock,
  AlertTriangle, Lightbulb, Bookmark, StickyNote, BarChart3,
  ChevronLeft, Star, ListChecks, Target
} from 'lucide-react'
import { getSubject, getChapter, getSubjectColorClass } from '../data/subjects'
import { useApp } from '../hooks/useApp'
import MathRenderer from '../components/formula/MathRenderer'
import SummaryCard from '../components/summary/SummaryCard'
import FormulaList from '../components/formula/FormulaList'
import QuestionCard from '../components/cards/QuestionCard'
import FlashcardDeck from '../components/flashcards/FlashcardDeck'
import QuizEngine from '../components/quiz/QuizEngine'
import LastMinuteRevision, { PYQSection } from '../components/revision/LastMinuteRevision'
import { ProgressBar } from '../components/progress/ProgressRing'
import { getDifficultyLabel } from '../utils/helpers'

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'summary', label: 'Summary', icon: Layers },
  { id: 'topics', label: 'Topics', icon: Target },
  { id: 'formulas', label: 'Formulas', icon: Calculator },
  { id: 'definitions', label: 'Definitions', icon: BookOpen },
  { id: 'questions', label: 'Questions', icon: HelpCircle },
  { id: 'pyqs', label: 'PYQs', icon: Clock },
  { id: 'repeated', label: 'Most Repeated', icon: Star },
  { id: 'practice', label: 'Practice', icon: Brain },
  { id: 'quiz', label: 'MCQ Quiz', icon: ListChecks },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'lastminute', label: 'Last Minute', icon: Clock },
  { id: 'tips', label: 'Exam Tips', icon: Lightbulb },
  { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle },
  { id: 'notes', label: 'Notes', icon: StickyNote },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
]

export default function Chapter() {
  const { subjectId, chapterId } = useParams()
  const subject = getSubject(subjectId)
  const chapter = getChapter(subjectId, chapterId)
  const {
    markSectionViewed, addRecentChapter, addDailyMinutes,
    getChapterProgress, getNote, saveNote, addBookmark, removeBookmark, isBookmarked,
  } = useApp()

  const [activeSection, setActiveSection] = useState('overview')
  const [noteText, setNoteText] = useState(() => getNote(subjectId, chapterId))
  const progress = getChapterProgress(subjectId, chapterId)
  const bookmarkId = `chapter-${subjectId}-${chapterId}`

  useEffect(() => {
    if (chapter) {
      addRecentChapter(subjectId, chapterId, chapter.title)
      addDailyMinutes(5)
    }
  }, [chapter, subjectId, chapterId, addRecentChapter, addDailyMinutes])

  useEffect(() => {
    if (activeSection) {
      markSectionViewed(subjectId, chapterId, activeSection)
    }
  }, [activeSection, subjectId, chapterId, markSectionViewed])

  if (!subject || !chapter) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Chapter not found</h1>
        <Link to="/subjects" className="text-primary mt-4 inline-block">Back to subjects</Link>
      </div>
    )
  }

  const gradient = subject.gradient || getSubjectColorClass(subject.color)

  const toggleChapterBookmark = () => {
    if (isBookmarked(bookmarkId)) {
      removeBookmark(bookmarkId)
    } else {
      addBookmark({
        id: bookmarkId,
        type: 'chapter',
        title: chapter.title,
        subjectId,
        chapterId,
      })
    }
  }

  const scrollToSection = (id) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Helmet>
        <title>{chapter.title} — {subject.shortName} — Durva Revision</title>
      </Helmet>

      <Link
        to={`/subjects/${subjectId}`}
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary mb-4"
      >
        <ChevronLeft className="w-4 h-4" /> Back to {subject.shortName}
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl bg-gradient-to-r ${gradient} p-6 md:p-10 text-white mb-6`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-white/70 text-sm">Chapter {chapter.chapterNumber}</span>
            <h1 className="text-2xl md:text-4xl font-bold mt-1">{chapter.title}</h1>
            <div className="flex flex-wrap gap-3 mt-4 text-sm">
              <span className="px-3 py-1 rounded-full bg-white/20">{chapter.estimatedRevisionTime}</span>
              <span className="px-3 py-1 rounded-full bg-white/20">{chapter.marksWeightage}</span>
              <span className="px-3 py-1 rounded-full bg-white/20">{getDifficultyLabel(chapter.difficulty)}</span>
            </div>
          </div>
          <button
            onClick={toggleChapterBookmark}
            className={`p-3 rounded-xl transition-colors ${
              isBookmarked(bookmarkId) ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked(bookmarkId) ? 'fill-current' : ''}`} />
          </button>
        </div>
      </motion.div>

      {/* Section Nav */}
      <div className="sticky top-[73px] z-10 -mx-4 px-4 py-3 mb-6 glass overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeSection === id
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {/* Overview */}
        <section id="overview">
          <h2 className="section-title mb-6">Overview</h2>
          <div className="glass-card p-6 mb-6">
            <MathRenderer content={chapter.detailedSummary} className="text-base leading-relaxed block" />
          </div>
          <SummaryCard title="5-Minute Summary" items={chapter.fiveMinuteSummary} type="info" />
          <div className="mt-6">
            <SummaryCard title="Learning Objectives" items={chapter.learningObjectives} type="success" />
          </div>
        </section>

        {/* Summary */}
        <section id="summary">
          <h2 className="section-title mb-6">Summary</h2>
          <SummaryCard title="Key Points" items={chapter.fiveMinuteSummary} type="info" />
        </section>

        {/* Topics */}
        <section id="topics">
          <h2 className="section-title mb-6">Important Topics</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {chapter.importantTopics?.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 flex items-center gap-3"
              >
                <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
                <span className="font-medium">{topic}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Formulas */}
        <section id="formulas">
          <h2 className="section-title mb-6">Important Formulas</h2>
          <FormulaList
            formulas={chapter.allImportantFormulas}
            subjectId={subjectId}
            chapterId={chapterId}
            chapterTitle={chapter.title}
          />
        </section>

        {/* Definitions */}
        <section id="definitions">
          <h2 className="section-title mb-6">Important Definitions</h2>
          <div className="space-y-4">
            {chapter.importantDefinitions?.map((def, i) => (
              <div key={i} className="glass-card p-5">
                <MathRenderer content={def} className="block" />
              </div>
            ))}
          </div>
        </section>

        {/* Important Questions */}
        <section id="questions">
          <h2 className="section-title mb-6">Important Questions</h2>
          <div className="space-y-4">
            {chapter.mostImportantQuestions?.map((q, i) => (
              <QuestionCard
                key={i}
                question={q}
                index={i}
                subjectId={subjectId}
                chapterId={chapterId}
              />
            ))}
          </div>
        </section>

        {/* PYQs */}
        <section id="pyqs">
          <h2 className="section-title mb-6">Previous Year Questions</h2>
          <PYQSection questions={chapter.previousYearQuestions} />
        </section>

        {/* Most Repeated */}
        <section id="repeated">
          <h2 className="section-title mb-6">Most Repeated Questions</h2>
          <div className="space-y-4">
            {chapter.mostRepeatedQuestions?.map((q, i) => (
              <QuestionCard
                key={i}
                question={{ ...q, question: q.question, difficulty: 4 }}
                index={`r${i}`}
                subjectId={subjectId}
                chapterId={chapterId}
                showStar
                occurrences={q.occurrences}
              />
            ))}
          </div>
        </section>

        {/* Practice */}
        <section id="practice">
          <h2 className="section-title mb-6">Practice Questions</h2>
          <div className="space-y-4">
            {chapter.goodPracticeQuestions?.map((q, i) => (
              <QuestionCard
                key={i}
                question={q}
                index={`p${i}`}
                subjectId={subjectId}
                chapterId={chapterId}
              />
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section id="quiz">
          <h2 className="section-title mb-6">MCQ Quiz</h2>
          <div className="glass-card p-6">
            <QuizEngine
              mcqs={chapter.mcqs}
              subjectId={subjectId}
              chapterId={chapterId}
              chapterTitle={chapter.title}
            />
          </div>
        </section>

        {/* Flashcards */}
        <section id="flashcards">
          <h2 className="section-title mb-6">Flashcards</h2>
          <FlashcardDeck cards={chapter.flashcards} />
        </section>

        {/* Last Minute */}
        <section id="lastminute">
          <LastMinuteRevision chapter={chapter} subjectId={subjectId} />
        </section>

        {/* Exam Tips */}
        <section id="tips">
          <h2 className="section-title mb-6">Exam Tips</h2>
          <SummaryCard title="Tips for Board Exam" items={chapter.examTips} type="info" icon={Lightbulb} />
        </section>

        {/* Common Mistakes */}
        <section id="mistakes">
          <h2 className="section-title mb-6">Common Mistakes</h2>
          <SummaryCard title="Avoid These Errors" items={chapter.commonMistakes} type="warning" icon={AlertTriangle} />
        </section>

        {/* Notes */}
        <section id="notes">
          <h2 className="section-title mb-6">Your Notes</h2>
          <div className="glass-card p-5">
            <textarea
              value={noteText}
              onChange={(e) => {
                setNoteText(e.target.value)
                saveNote(subjectId, chapterId, e.target.value)
              }}
              placeholder="Write your personal notes here..."
              className="w-full h-40 bg-transparent outline-none resize-none text-slate-700 dark:text-slate-300"
            />
          </div>
        </section>

        {/* Progress */}
        <section id="progress">
          <h2 className="section-title mb-6">Your Progress</h2>
          <div className="glass-card p-6 space-y-4">
            <ProgressBar value={progress.completed || 0} label="Chapter Completion" />
            <ProgressBar value={progress.revision || 0} label="Revision Progress" color="bg-secondary" />
            <ProgressBar value={progress.quiz || 0} label="Quiz Score" color="bg-success" />
            <p className="text-sm text-slate-500">
              Sections viewed: {(progress.sectionsViewed || []).length} / {SECTIONS.length}
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
