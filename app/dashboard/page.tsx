'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useAppStore, useAuth } from '@/lib/store'
import { formatDistanceToNow } from 'date-fns'
import { Heart, ArrowRight, Users, Sparkles, Calendar, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  const { entries } = useAppStore()

  const stats = useMemo(() => {
    const totalEntries = entries.length
    const favoriteCount = entries.filter((e) => e.isFavorite).length
    const allPeople = new Set(
      entries
        .flatMap((e) => e.extractedPeople?.map((p) => p.id) || [])
    )
    const allThemes = new Set(
      entries.flatMap((e) => e.extractedThemes?.map((t) => t.id) || [])
    )

    return {
      totalEntries,
      favoriteCount,
      peopleCount: allPeople.size,
      themesCount: allThemes.size,
      todayEntry: entries.find(
        (e) => new Date(e.createdAt).toDateString() === new Date().toDateString()
      ),
    }
  }, [entries])

  const recentEntries = entries.slice(0, 3)

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back, {user?.email.split('@')[0]}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {stats.todayEntry ? 'You journaled today. Good.' : 'Ready to reflect?'}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <StatCard
          icon={<Calendar className="w-5 h-5" />}
          label="Total Entries"
          value={stats.totalEntries}
          detail="Growing your archive"
        />
        <StatCard
          icon={<Heart className="w-5 h-5" />}
          label="Favorites"
          value={stats.favoriteCount}
          detail="Moments you cherish"
        />
        <StatCard
          icon={<Users className="w-5 h-5" />}
          label="People"
          value={stats.peopleCount}
          detail="In your story"
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Themes"
          value={stats.themesCount}
          detail="What matters to you"
        />
      </div>

      {/* Write Button */}
      <div className="mb-12">
        <Link
          href="/dashboard/write"
          className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg"
        >
          <Sparkles className="w-5 h-5 mr-2" />
          Write New Entry
        </Link>
      </div>

      {/* Recent Entries */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Entries</h2>
          <Link
            href="/dashboard/timeline"
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
          >
            View all
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        <div className="space-y-4">
          {recentEntries.map((entry) => (
            <Link
              key={entry.id}
              href={`/dashboard/entry/${entry.id}`}
              className="block p-6 bg-gray-50 dark:bg-slate-800 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors border border-gray-200 dark:border-slate-700"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  {entry.title && (
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {entry.title}
                    </h3>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                  </p>
                </div>
                {entry.isFavorite && (
                  <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                )}
              </div>

              <p className="text-gray-700 dark:text-gray-300 line-clamp-2 mb-4">
                {entry.content}
              </p>

              <div className="flex flex-wrap gap-2">
                {entry.extractedPeople?.slice(0, 3).map((person) => (
                  <span
                    key={person.id}
                    className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
                  >
                    {person.name}
                  </span>
                ))}
                {entry.extractedThemes?.slice(0, 3).map((theme) => (
                  <span
                    key={theme.id}
                    className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm rounded-full"
                  >
                    {theme.themeName}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Discover Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DiscoverCard
          title="Memories"
          description="Explore moments from your past"
          href="/dashboard/memories"
          icon={<Calendar className="w-6 h-6" />}
        />
        <DiscoverCard
          title="People"
          description="Understand your relationships"
          href="/dashboard/people"
          icon={<Users className="w-6 h-6" />}
        />
        <DiscoverCard
          title="Search"
          description="Find entries by feeling or topic"
          href="/dashboard/search"
          icon={<Sparkles className="w-6 h-6" />}
        />
        <DiscoverCard
          title="Settings"
          description="Manage privacy and preferences"
          href="/dashboard/settings"
          icon={<TrendingUp className="w-6 h-6" />}
        />
      </div>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: React.ReactNode
  label: string
  value: number | string
  detail: string
}) {
  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-700 rounded-lg border border-blue-200 dark:border-slate-600">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</h3>
        <div className="text-blue-600 dark:text-blue-400">{icon}</div>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
      <p className="text-xs text-gray-600 dark:text-gray-400">{detail}</p>
    </div>
  )
}

function DiscoverCard({
  title,
  description,
  href,
  icon,
}: {
  title: string
  description: string
  href: string
  icon: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </div>
        <div className="text-gray-400 dark:text-gray-500">{icon}</div>
      </div>
    </Link>
  )
}
