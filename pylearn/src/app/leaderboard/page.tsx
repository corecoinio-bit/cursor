import { supabase } from '@/lib/supabaseClient'

export default async function LeaderboardPage() {
  const { data } = await supabase.from('scores').select('user_id, points, streak').order('points', { ascending: false }).limit(20)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Leaderboard</h1>
      <div className="rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr><th className="text-left p-3">Rank</th><th className="text-left p-3">User</th><th className="text-left p-3">Points</th><th className="text-left p-3">Streak</th></tr>
          </thead>
          <tbody>
            {(data ?? []).map((row: any, i: number) => (
              <tr key={row.user_id} className="border-t">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{String(row.user_id).slice(0, 8)}</td>
                <td className="p-3">{row.points}</td>
                <td className="p-3">{row.streak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}