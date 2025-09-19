import { notFound } from 'next/navigation'
import { curriculum } from '@/data/curriculum'
import { PyPlayground } from '@/components/PyPlayground'
import { ProgressBar } from '@/components/ProgressBar'

export default function LessonPage({ params }: { params: { level: string; lesson: string } }) {
  const lessons = (curriculum as any)[params.level]
  if (!lessons) return notFound()
  const data = lessons.find((x: any) => x.id === params.lesson)
  if (!data) return notFound()

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p className="text-slate-600">{data.summary}</p>

      <PyPlayground starter={data.codeStarter} lessonKey={`${params.level}/${params.lesson}`} />

      <div className="space-y-2">
        <div className="text-sm text-slate-600">Lesson progress</div>
        <ProgressBar value={30} />
      </div>
    </div>
  )
}