import { curriculum } from '@/data/curriculum'
import { LessonCard } from '@/components/LessonCard'

export default function LearnPage() {
  return (
    <div className="space-y-8">
      {Object.entries(curriculum).map(([level, lessons]) => (
        <section key={level}>
          <h2 className="text-2xl font-bold capitalize mb-3">{level}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map(lesson => (
              <LessonCard key={lesson.id} level={level} id={lesson.id} title={lesson.title} summary={lesson.summary} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}