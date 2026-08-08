'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { format } from 'date-fns'
import { Heart, Calendar, TrendingUp, Users } from 'lucide-react'

export default function MemoriesPage() {
  const { entries } = useAppStore()
  const [selectedTab, setSelectedTab] = useState<'on-this-day' | 'favorites' | 'year-review' | 'people'>(
    'on-this-day'
  )

  // On This Day
  const onThisDayMemories = useMemo(() => {
    const today = new Date()
    const month = today.getMonth()
    const day = today.getDate()

    return entries.filter((entry) => {
      const entryDate = new Date(entry.createdAt)
      return entryDate.getMonth() === month && entryDate.getDate() === day && entryDate.getFullYear() !== today.getFullYear()
    })
  }, [entries])

  // Favorites
  const favoriteEntries = useMemo(() => {
    return entries.filter((e) => e.isFavorite).sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [entries])

  // Year in Review
  const yearReview = useMemo(() => {
    const currentYear = new Date().getFullYear()
    const yearEntries = entries.filter((e) => new Date(e.createdAt).getFullYear() === currentYear)

    const people = new Map()
    const themes = new Map()
    const totalMood: Record<string, number> = {}

    yearEntries.forEach((entry) => {
      entry.extractedPeople?.forEach((person) => {
        people.set(person.id, person)
      })
      entry.extractedThemes?.forEach((theme) => {
        themes.set(theme.id, theme)
      })
      if (entry.mood) {
        totalMood[entry.mood] = (totalMood[entry.mood] || 0) + 1
      }
    })

    return {
      totalEntries: yearEntries.length,
      totalWords: yearEntries.reduce((sum, e) => sum + e.wordCount, 0),
      people: Array.from(people.values()),
      themes: Array.from(themes.values()),
      mood: totalMood,
    }
  }, [entries])

  // Top People
  const topPeople = useMemo(() => {
    const peopleMap = new Map()

    entries.forEach((entry) => {
      entry.extractedPeople?.forEach((person) => {
        if (!peopleMap.has(person.id)) {
          peopleMap.set(person.id, { ...person, entryCount: 0 })
        }
        peopleMap.get(person.id).entryCount++
      })
    })

    return Array.from(peopleMap.values())
      .sort((a, b) => b.entryCount - a.entryCount)
      .slice(0, 10)
  }, [entries])

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Memories & Retrospection</h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200 dark:border-slate-700">
        <TabButton
          active={selectedTab === 'on-this-day'}
          onClick={() => setSelectedTab('on-this-day')}
          icon={<Calendar className="w-4 h-4" />}
        >
          On This Day
        </TabButton>
        <TabButton
          active={selectedTab === 'favorites'}
          onClick={() => setSelectedTab('favorites')}
          icon={<Heart className="w-4 h-4" />}
        >
          Favorites
        </TabButton>
        <TabButton
          active={selectedTab === 'year-review'}
          onClick={() => setSelectedTab('year-review')}
          icon={<TrendingUp className="w-4 h-4" />}
        >
          Year in Review
        </TabButton>
        <TabButton
          active={selectedTab === 'people'}
          onClick={() => setSelectedTab('people')}
          icon={<Users className="w-4 h-4" />}
        >
          People
        </TabButton>
      </div>

      {/* Tab Content */}
      <div>
        {selectedTab === 'on-this-day' && (
          <div className="space-y-4">
            {onThisDayMemories.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <p>No entries from this day in previous years.</p>
              </div>
            ) : (
              onThisDayMemories.map((entry) => (
                <MemoryCard key={entry.id} entry={entry} />
              ))
            )}
          </div>
        )}

        {selectedTab === 'favorites' && (
          <div className="space-y-4">
            {favoriteEntries.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <p>You haven't marked any favorites yet.</p>
              </div>
            ) : (
              favoriteEntries.map((entry) => (
                <MemoryCard key={entry.id} entry={entry} />
              ))
            )}
          </div>
        )}

        {selectedTab === 'year-review' && (
          <div className="space-y-8">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <StatBox label="Total Entries" value={yearReview.totalEntries} />
              <StatBox label="Total Words" value={yearReview.totalWords.toLocaleString()} />
            </div>

            {/* Top Themes */}
            {yearReview.themes.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  What You've Been Thinking About
                </h3>
                <div className="flex flex-wrap gap-2">
                  {yearReview.themes.slice(0, 8).map((theme) => (
                    <span
                      key={theme.id}
                      className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm"
                    >
                      🏷️ {theme.themeName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Top People */}
            {yearReview.people.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Important People
                </h3>
                <div className="flex flex-wrap gap-2">
                  {yearReview.people.slice(0, 8).map((person) => (
                    <span
                      key={person.id}
                      className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      👤 {person.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Mood Distribution */}
            {Object.keys(yearReview.mood).length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Your Emotional Arc
                </h3>
                <div className="space-y-2">
                  {Object.entries(yearReview.mood)
                    .sort((a, b) => b[1] - a[1])
                    .map(([mood, count]) => (
                      <div key={mood} className="flex items-center gap-4">
                        <span className="w-24 capitalize text-sm font-medium text-gray-700 dark:text-gray-300">
                          {mood}
                        </span>
                        <div className="flex-1 h-6 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                            style={{
                              width: `${(count / yearReview.totalEntries) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {count}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {selectedTab === 'people' && (
          <div className="space-y-4">
            {topPeople.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <p>No people found in your entries.</p>
              </div>
            ) : (
              topPeople.map((person) => (
                <div
                  key={person.id}
                  className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {person.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {person.relationshipType} • Mentioned in {person.entryCount} entries
                      </p>
                      {person.mentionContexts.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {person.mentionContexts.slice(0, 3).map((context: string, i: number) => (
                            <span
                              key={i}
                              className="text-xs px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded"
                            >
                              {context}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <Link
                      href={`/dashboard/timeline?person=${person.id}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors"
                    >
                      View entries
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function TabButton({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
        active
          ? 'border-blue-600 text-blue-600 dark:text-blue-400'
          : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
      }`}
    >
      {icon}
      {children}
    </button>
  )
}

function MemoryCard({ entry }: { entry: any }) {
  return (
    <Link
      href={`/dashboard/entry/${entry.id}`}
      className="block p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg border-2 border-amber-200 dark:border-amber-800 hover:shadow-lg transition-shadow"
    >
      <p className="text-sm text-amber-700 dark:text-amber-300 font-medium mb-2">
        {new Date(entry.createdAt).getFullYear()} • {format(new Date(entry.createdAt), 'MMM dd, yyyy')}
      </p>
      {entry.title && (
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {entry.title}
        </h3>
      )}
      <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
        {entry.content}
      </p>
    </Link>
  )
}

function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-lg border border-blue-200 dark:border-blue-700">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </p>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
  )
}
