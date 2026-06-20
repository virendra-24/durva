import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Heart, BookOpen } from 'lucide-react'
import student from '../data/student.json'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — Durva Revision</title>
      </Helmet>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            D
          </div>
          <h1 className="section-title">Durva Revision</h1>
          <p className="text-slate-500 mt-2">Premium revision platform for SSC Board 2027</p>
        </div>

        <div className="glass-card p-6 space-y-4 mb-6">
          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
            Built with love for <strong>{student.name}</strong>, preparing for the{' '}
            <strong>{student.board}</strong> {student.class} Board Examination in{' '}
            <strong>{student.exam}</strong>.
          </p>
          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
            This is not a textbook or coaching notes — it&apos;s a revision platform designed to
            make studying enjoyable, reduce exam stress, and help you revise smarter.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <div className="glass-card p-5 text-center">
            <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold">JSON-Powered</h3>
            <p className="text-sm text-slate-500 mt-1">Add subjects by dropping JSON folders</p>
          </div>
          <div className="glass-card p-5 text-center">
            <Heart className="w-8 h-8 text-danger mx-auto mb-2" />
            <h3 className="font-semibold">Made for Durva</h3>
            <p className="text-sm text-slate-500 mt-1">Personalized revision experience</p>
          </div>
        </div>

        <div className="text-center text-sm text-slate-400">
          <p>MIT License · Built with React, Vite & Tailwind CSS</p>
          <Link to="/" className="text-primary hover:underline mt-4 inline-block">
            Back to Home
          </Link>
        </div>
      </div>
    </>
  )
}
