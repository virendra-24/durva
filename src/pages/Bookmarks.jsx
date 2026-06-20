import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Bookmark, Calculator, HelpCircle, BookOpen, Trash2 } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import MathRenderer from '../components/formula/MathRenderer'

const TYPE_ICONS = {
  chapter: BookOpen,
  formula: Calculator,
  question: HelpCircle,
  topic: Bookmark,
}

export default function Bookmarks() {
  const { bookmarks, removeBookmark } = useApp()

  return (
    <>
      <Helmet>
        <title>Bookmarks — Durva Revision</title>
      </Helmet>
      <div className="mb-8">
        <h1 className="section-title">Bookmarks</h1>
        <p className="text-slate-500 mt-2">Your saved chapters, questions, and formulas</p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">No bookmarks yet. Start bookmarking while revising!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookmarks.map((b) => {
            const Icon = TYPE_ICONS[b.type] || Bookmark
            const url =
              b.type === 'chapter' || b.type === 'question'
                ? `/subjects/${b.subjectId}/chapters/${b.chapterId}`
                : '#'

            return (
              <div key={b.id} className="glass-card p-4 flex items-center gap-4 group">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <Link to={url} className="flex-1 min-w-0">
                  <p className="font-medium truncate">{b.title}</p>
                  <p className="text-xs text-slate-500 capitalize">{b.type}</p>
                  {b.content && (
                    <div className="text-sm text-slate-600 mt-1 line-clamp-1">
                      <MathRenderer content={b.content} />
                    </div>
                  )}
                </Link>
                <button
                  onClick={() => removeBookmark(b.id)}
                  className="p-2 text-slate-400 hover:text-danger opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove bookmark"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}
