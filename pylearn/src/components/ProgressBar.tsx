export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full h-2 bg-slate-200 rounded-full">
      <div className="h-2 bg-brand rounded-full transition-all" style={{ width: `${Math.min(100, value)}%` }}/>
    </div>
  )
}