import { Helmet } from 'react-helmet-async'
import { getAllSubjects } from '../data/subjects'
import SubjectCard from '../components/cards/SubjectCard'

export default function Subjects() {
  const subjects = getAllSubjects()

  return (
    <>
      <Helmet>
        <title>Subjects — Durva Revision</title>
      </Helmet>
      <div className="mb-8">
        <h1 className="section-title">All Subjects</h1>
        <p className="text-slate-500 mt-2">Choose a subject to start revising</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, i) => (
          <SubjectCard key={subject.id} subject={subject} index={i} />
        ))}
      </div>
    </>
  )
}
