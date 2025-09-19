import { motion } from 'framer-motion'
import Link from 'next/link'
import { PyPlayground } from '@/components/PyPlayground'

export default function HomePage() {
  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <div>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-3">
          Learn Python the fun way
        </motion.h1>
        <p className="text-slate-600 mb-4">
          A playful blend of Duolingo, LeetCode, and Codecademy. Earn points, unlock levels, and build real projects.
        </p>
        <div className="flex gap-3">
          <Link href="/learn" className="px-4 py-2 rounded-md bg-brand text-white">Start Learning</Link>
          <Link href="/leaderboard" className="px-4 py-2 rounded-md border">See Leaderboard</Link>
        </div>
      </div>
      <PyPlayground />
    </div>
  )
}