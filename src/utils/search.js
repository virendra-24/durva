import { getAllSubjects, getChapter } from '../data/subjects'

export function buildSearchIndex() {
  const index = []
  const subjects = getAllSubjects()

  subjects.forEach((subject) => {
    index.push({
      id: `subject-${subject.id}`,
      type: 'subject',
      title: subject.name,
      subtitle: subject.description,
      subjectId: subject.id,
      url: `/subjects/${subject.id}`,
      tags: [subject.shortName],
    })

    subject.chapters.forEach((chapter) => {
      index.push({
        id: `chapter-${subject.id}-${chapter.id}`,
        type: 'chapter',
        title: chapter.title,
        subtitle: `${subject.shortName} · Ch ${chapter.chapterNumber}`,
        subjectId: subject.id,
        chapterId: chapter.id,
        url: `/subjects/${subject.id}/chapters/${chapter.id}`,
        tags: chapter.tags || [],
      })

      ;(chapter.allImportantFormulas || []).forEach((formula, i) => {
        index.push({
          id: `formula-${subject.id}-${chapter.id}-${i}`,
          type: 'formula',
          title: formula.plain,
          subtitle: `${chapter.title} · Formula`,
          subjectId: subject.id,
          chapterId: chapter.id,
          url: `/subjects/${subject.id}/chapters/${chapter.id}#formulas`,
          content: formula.latex,
          tags: ['formula', ...(chapter.tags || [])],
        })
      })

      ;(chapter.importantDefinitions || []).forEach((def, i) => {
        index.push({
          id: `definition-${subject.id}-${chapter.id}-${i}`,
          type: 'definition',
          title: def.split(':')[0]?.replace(/"/g, '') || def.slice(0, 50),
          subtitle: `${chapter.title} · Definition`,
          subjectId: subject.id,
          chapterId: chapter.id,
          url: `/subjects/${subject.id}/chapters/${chapter.id}#definitions`,
          content: def,
          tags: ['definition'],
        })
      })

      ;(chapter.importantTopics || []).forEach((topic, i) => {
        index.push({
          id: `topic-${subject.id}-${chapter.id}-${i}`,
          type: 'topic',
          title: topic,
          subtitle: `${chapter.title} · Topic`,
          subjectId: subject.id,
          chapterId: chapter.id,
          url: `/subjects/${subject.id}/chapters/${chapter.id}#topics`,
          tags: ['topic'],
        })
      })

      ;(chapter.mostImportantQuestions || []).forEach((q, i) => {
        index.push({
          id: `question-${subject.id}-${chapter.id}-${i}`,
          type: 'question',
          title: q.question?.slice(0, 80) || 'Question',
          subtitle: `${chapter.title} · Question`,
          subjectId: subject.id,
          chapterId: chapter.id,
          url: `/subjects/${subject.id}/chapters/${chapter.id}#questions`,
          content: q.question,
          tags: ['question'],
        })
      })
    })
  })

  return index
}

export function searchContent(query, index) {
  if (!query.trim()) return []
  const q = query.toLowerCase().trim()
  const terms = q.split(/\s+/)

  return index
    .map((item) => {
      const searchable = [
        item.title,
        item.subtitle,
        item.content,
        ...(item.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const score = terms.reduce((acc, term) => {
        if (searchable.includes(term)) return acc + 1
        return acc
      }, 0)

      return { ...item, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20)
}

export function getChapterByIds(subjectId, chapterId) {
  return getChapter(subjectId, chapterId)
}
