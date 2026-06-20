/**
 * Dynamic subject loader — add a new folder under subjects/ with manifest.json + chapter*.json
 * and it will be auto-discovered. No code changes required.
 */

const manifestModules = import.meta.glob('./*/manifest.json', { eager: true, import: 'default' })
const chapterModules = import.meta.glob('./*/chapter*.json', { eager: true, import: 'default' })

function getSubjectIdFromPath(path) {
  const match = path.match(/\.\/([^/]+)\//)
  return match ? match[1] : null
}

function buildSubjects() {
  return Object.entries(manifestModules)
    .map(([path, manifest]) => {
      const subjectId = manifest.id || getSubjectIdFromPath(path)
      const subjectChapters = Object.entries(chapterModules)
        .filter(([chapterPath]) => chapterPath.includes(`/${subjectId}/`))
        .map(([, chapter]) => chapter)
        .sort((a, b) => (a.chapterNumber || 0) - (b.chapterNumber || 0))

      return {
        ...manifest,
        id: subjectId,
        chapters: subjectChapters,
      }
    })
    .sort((a, b) => (a.order || 99) - (b.order || 99))
}

let cachedSubjects = null

export function getAllSubjects() {
  if (!cachedSubjects) {
    cachedSubjects = buildSubjects()
  }
  return cachedSubjects
}

export function getSubject(subjectId) {
  return getAllSubjects().find((s) => s.id === subjectId) || null
}

export function getChapter(subjectId, chapterId) {
  const subject = getSubject(subjectId)
  if (!subject) return null
  return subject.chapters.find((c) => c.id === chapterId) || null
}

export function getSubjectColorClass(color) {
  const colors = {
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-emerald-500 to-teal-500',
    orange: 'from-orange-500 to-amber-500',
    teal: 'from-teal-500 to-cyan-500',
    purple: 'from-purple-500 to-violet-500',
    red: 'from-red-500 to-rose-500',
    indigo: 'from-indigo-500 to-blue-500',
    pink: 'from-pink-500 to-rose-500',
  }
  return colors[color] || colors.blue
}

export function getSubjectIconColor(color) {
  const colors = {
    blue: 'text-blue-500 bg-blue-50 dark:bg-blue-950',
    green: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950',
    orange: 'text-orange-500 bg-orange-50 dark:bg-orange-950',
    teal: 'text-teal-500 bg-teal-50 dark:bg-teal-950',
    purple: 'text-purple-500 bg-purple-50 dark:bg-purple-950',
    red: 'text-red-500 bg-red-50 dark:bg-red-950',
    indigo: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950',
    pink: 'text-pink-500 bg-pink-50 dark:bg-pink-950',
  }
  return colors[color] || colors.blue
}
