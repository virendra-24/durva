import FormulaCard from './FormulaCard'

export default function FormulaList({ formulas, subjectId, chapterId, chapterTitle }) {
  if (!formulas?.length) return null

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {formulas.map((formula, index) => (
        <FormulaCard
          key={index}
          formula={formula}
          index={index}
          subjectId={subjectId}
          chapterId={chapterId}
          chapterTitle={chapterTitle}
        />
      ))}
    </div>
  )
}
