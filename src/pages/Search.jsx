import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Search, BookOpen, Calculator, HelpCircle, Tag } from 'lucide-react'
import { buildSearchIndex, searchContent } from '../utils/search'
import MathRenderer from '../components/formula/MathRenderer'

const TYPE_ICONS = {
  subject: BookOpen,
  chapter: BookOpen,
  formula: Calculator,
  question: HelpCircle,
  definition: Tag,
  topic: Tag,
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const index = buildSearchIndex()
  const results = searchContent(query, index)

  return (
    <>
      <Helmet>
        <title>Search — Durva Revision</title>
      </Helmet>
      <div className="mb-8">
        <h1 className="section-title">Search</h1>
        <p className="text-slate-500 mt-2">Find formulas, questions, topics, and more</p>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anything..."
          className="w-full pl-12 pr-4 py-4 rounded-2xl glass-card outline-none focus:ring-2 focus:ring-primary/30 text-lg"
          autoFocus
        />
      </div>

      {query && (
        <p className="text-sm text-slate-500 mb-4">{results.length} results</p>
      )}

      <div className="space-y-2">
        {results.map((item) => {
          const Icon = TYPE_ICONS[item.type] || Search
          return (
            <Link
              key={item.id}
              to={item.url}
              className="glass-card p-4 flex items-center gap-4 hover:shadow-md transition-shadow block"
            >
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-slate-500">{item.subtitle}</p>
                {item.content && (
                  <div className="text-sm mt-1 line-clamp-2">
                    <MathRenderer content={item.content} />
                  </div>
                )}
              </div>
              <span className="text-xs text-slate-400 capitalize shrink-0">{item.type}</span>
            </Link>
          )
        })}
      </div>

      {!query && (
        <div className="text-center py-16 text-slate-400">
          <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Start typing to search across all subjects and chapters</p>
        </div>
      )}
    </>
  )
}
