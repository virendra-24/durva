import { createContext, useEffect, useMemo, useCallback, useState } from 'react'
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage'

const defaultSettings = {
  theme: 'system',
  animations: true,
}

const defaultProgress = {}
const defaultBookmarks = []
const defaultNotes = {}
const defaultRecent = []
const defaultFavorites = { chapters: [], formulas: [] }
const defaultDaily = { date: '', minutes: 0 }

const AppContext = createContext(null)

export { AppContext }

function useStateSync(key, defaultValue) {
  const [state, setState] = useState(() => getStorageItem(key, defaultValue))

  useEffect(() => {
    setStorageItem(key, state)
  }, [key, state])

  return [state, setState]
}

export function AppProvider({ children }) {
  const [settings, setSettingsState] = useStateSync(STORAGE_KEYS.SETTINGS, defaultSettings)
  const [progress, setProgressState] = useStateSync(STORAGE_KEYS.PROGRESS, defaultProgress)
  const [bookmarks, setBookmarksState] = useStateSync(STORAGE_KEYS.BOOKMARKS, defaultBookmarks)
  const [notes, setNotesState] = useStateSync(STORAGE_KEYS.NOTES, defaultNotes)
  const [recent, setRecentState] = useStateSync(STORAGE_KEYS.RECENT, defaultRecent)
  const [favorites, setFavoritesState] = useStateSync(STORAGE_KEYS.FAVORITES, defaultFavorites)
  const [daily, setDailyState] = useStateSync(STORAGE_KEYS.DAILY, defaultDaily)
  const [quizHistory, setQuizHistoryState] = useStateSync(STORAGE_KEYS.QUIZ_HISTORY, [])

  useEffect(() => {
    const root = document.documentElement
    const applyTheme = (theme) => {
      if (theme === 'dark') {
        root.classList.add('dark')
      } else if (theme === 'light') {
        root.classList.remove('dark')
      } else {
        root.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches)
      }
    }
    applyTheme(settings.theme)

    if (settings.theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const handler = () => applyTheme('system')
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
  }, [settings.theme])

  const setSettings = useCallback((updates) => {
    setSettingsState((prev) => ({ ...prev, ...updates }))
  }, [setSettingsState])

  const getChapterProgress = useCallback(
    (subjectId, chapterId) => {
      const key = `${subjectId}:${chapterId}`
      return (
        progress[key] || {
          completed: 0,
          revision: 0,
          quiz: 0,
          formulaMastery: 0,
          lastRevised: null,
          sectionsViewed: [],
        }
      )
    },
    [progress]
  )

  const updateChapterProgress = useCallback(
    (subjectId, chapterId, updates) => {
      const key = `${subjectId}:${chapterId}`
      setProgressState((prev) => ({
        ...prev,
        [key]: {
          ...(prev[key] || {
            completed: 0,
            revision: 0,
            quiz: 0,
            formulaMastery: 0,
            sectionsViewed: [],
          }),
          ...updates,
          lastRevised: updates.lastRevised ?? new Date().toISOString(),
        },
      }))
    },
    [setProgressState]
  )

  const markSectionViewed = useCallback(
    (subjectId, chapterId, section) => {
      const current = getChapterProgress(subjectId, chapterId)
      const sections = new Set(current.sectionsViewed || [])
      sections.add(section)
      const totalSections = 12
      const completed = Math.round((sections.size / totalSections) * 100)
      updateChapterProgress(subjectId, chapterId, {
        sectionsViewed: [...sections],
        completed,
        revision: Math.min(100, Math.round(completed * 0.7 + (current.quiz || 0) * 0.3)),
      })
    },
    [getChapterProgress, updateChapterProgress]
  )

  const addBookmark = useCallback((bookmark) => {
    setBookmarksState((prev) => {
      if (prev.some((b) => b.id === bookmark.id)) return prev
      return [bookmark, ...prev]
    })
  }, [setBookmarksState])

  const removeBookmark = useCallback((id) => {
    setBookmarksState((prev) => prev.filter((b) => b.id !== id))
  }, [setBookmarksState])

  const isBookmarked = useCallback(
    (id) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  )

  const toggleFavoriteChapter = useCallback((subjectId, chapterId) => {
    setFavoritesState((prev) => {
      const key = `${subjectId}:${chapterId}`
      const chapters = prev.chapters.includes(key)
        ? prev.chapters.filter((c) => c !== key)
        : [...prev.chapters, key]
      return { ...prev, chapters }
    })
  }, [setFavoritesState])

  const toggleFavoriteFormula = useCallback((formulaId) => {
    setFavoritesState((prev) => {
      const formulas = prev.formulas.includes(formulaId)
        ? prev.formulas.filter((f) => f !== formulaId)
        : [...prev.formulas, formulaId]
      return { ...prev, formulas }
    })
  }, [setFavoritesState])

  const addRecentChapter = useCallback((subjectId, chapterId, title) => {
    setRecentState((prev) => {
      const filtered = prev.filter((r) => r.key !== `${subjectId}:${chapterId}`)
      return [
        {
          key: `${subjectId}:${chapterId}`,
          subjectId,
          chapterId,
          title,
          visitedAt: new Date().toISOString(),
        },
        ...filtered,
      ].slice(0, 8)
    })
  }, [setRecentState])

  const saveNote = useCallback((subjectId, chapterId, text) => {
    const key = `${subjectId}:${chapterId}`
    setNotesState((prev) => ({ ...prev, [key]: text }))
  }, [setNotesState])

  const getNote = useCallback(
    (subjectId, chapterId) => notes[`${subjectId}:${chapterId}`] || '',
    [notes]
  )

  const addDailyMinutes = useCallback((minutes) => {
    const today = new Date().toDateString()
    setDailyState((prev) => {
      if (prev.date !== today) return { date: today, minutes }
      return { date: today, minutes: prev.minutes + minutes }
    })
  }, [setDailyState])

  const saveQuizResult = useCallback(
    (result) => {
      setQuizHistoryState((prev) => [result, ...prev].slice(0, 50))
      updateChapterProgress(result.subjectId, result.chapterId, { quiz: result.accuracy })
    },
    [setQuizHistoryState, updateChapterProgress]
  )

  const resetProgress = useCallback(() => {
    setProgressState(defaultProgress)
    setQuizHistoryState([])
    setDailyState(defaultDaily)
    setRecentState([])
  }, [setProgressState, setQuizHistoryState, setDailyState, setRecentState])

  const getSubjectStats = useCallback(
    (subject) => {
      if (!subject?.chapters?.length) {
        return { completed: 0, revision: 0, quiz: 0, formulaMastery: 0 }
      }

      let completed = 0
      let revision = 0
      let quiz = 0
      let formulaMastery = 0
      subject.chapters.forEach((ch) => {
        const p = getChapterProgress(subject.id, ch.id)
        completed += p.completed || 0
        revision += p.revision || 0
        quiz += p.quiz || 0
        formulaMastery += p.formulaMastery || 0
      })
      const n = subject.chapters.length
      return {
        completed: Math.round(completed / n),
        revision: Math.round(revision / n),
        quiz: Math.round(quiz / n),
        formulaMastery: Math.round(formulaMastery / n),
      }
    },
    [getChapterProgress]
  )

  const getWeakTopics = useCallback(() => {
    const weak = []
    Object.entries(progress).forEach(([key, p]) => {
      if ((p.quiz || 0) < 60 && (p.completed || 0) > 0) {
        const [subjectId, chapterId] = key.split(':')
        weak.push({ subjectId, chapterId, score: p.quiz || 0 })
      }
    })
    return weak.sort((a, b) => a.score - b.score).slice(0, 5)
  }, [progress])

  const value = useMemo(
    () => ({
      settings,
      setSettings,
      progress,
      bookmarks,
      notes,
      recent,
      favorites,
      daily,
      quizHistory,
      getChapterProgress,
      updateChapterProgress,
      markSectionViewed,
      addBookmark,
      removeBookmark,
      isBookmarked,
      toggleFavoriteChapter,
      toggleFavoriteFormula,
      addRecentChapter,
      saveNote,
      getNote,
      addDailyMinutes,
      saveQuizResult,
      resetProgress,
      getSubjectStats,
      getWeakTopics,
    }),
    [
      settings,
      setSettings,
      progress,
      bookmarks,
      notes,
      recent,
      favorites,
      daily,
      quizHistory,
      getChapterProgress,
      updateChapterProgress,
      markSectionViewed,
      addBookmark,
      removeBookmark,
      isBookmarked,
      toggleFavoriteChapter,
      toggleFavoriteFormula,
      addRecentChapter,
      saveNote,
      getNote,
      addDailyMinutes,
      saveQuizResult,
      resetProgress,
      getSubjectStats,
      getWeakTopics,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
