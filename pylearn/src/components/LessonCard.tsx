import Link from 'next/link'

export function LessonCard({ level, id, title, summary }: { level: string; id: string; title: string; summary: string }) {
  return (
    <Link href={`/learn/${level}/${id}`} className="block rounded-xl border p-4 bg-white hover:shadow-md transition">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-slate-600">{summary}</div>
    </Link>
  )
}