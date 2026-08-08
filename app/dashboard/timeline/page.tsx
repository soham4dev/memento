'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { formatDistanceToNow } from 'date-fns'
import { Heart, ChevronDown } from 'lucide-react'

type FilterType = 'all' | 'person' | 'emotion' | 'theme' | 'favorite'

export default function TimelinePage() {
  const { entries } = useAppStore()
  const [filterType, setFilterType] = useState<FilterType>('all')
  const [filterValue, setFilterValue] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')

  // Get unique people, emotions, and themes
  const allPeople = useMemo(() => {
    const people = new Map()
    entries.forEach((entry) => {
      entry.extractedPeople?.forEach((person) => {
        if (!people.has(person.id)) {
          people.set(person.id, person)
        }
      })
    })
    return Array.from(people.values())
  }, [entries])

  const allThemes = useMemo(() => {
    const themes = new Map()
    entries.forEach((entry) => {
      entry.extractedThemes?.forEach((theme) => {
        if (!themes.has(theme.id)) {
          themes.set(theme.id, theme)
        }
      })
    })
    return Array.from(themes.values())
  }, [entries])

  const emotions = useMemo(() => {
    const emotionSet = new Set<string>()
    entries.forEach((entry) => {
      if (entry.mood) emotionSet.add(entry.mood)
      entry.extractedEmotions?.forEach((e) => emotionSet.add(e.emotionType))
    })
    return Array.from(emotionSet)
  }, [entries])

  // Filter entries
  const filteredEntries = useMemo(() => {
    let result = [...entries]

    if (filterType === 'all') {
      // No additional filter
    } else if (filterType === 'person' && filterValue) {
      result = result.filter((e) =>
        e.extractedPeople?.some((p) => p.id === filterValue)
      )
    } else if (filterType === 'emotion' && filterValue) {
      result = result.filter(
        (e) =>
          e.mood === filterValue ||
          e.extractedEmotions?.some((em) => em.emotionType === filterValue)
      )
    } else if (filterType === 'theme' && filterValue) {
      result = result.filter((e) => e.extractedThemes?.some((t) => t.id === filterValue))
    } else if (filterType === 'favorite') {
      result = result.filter((e) => e.isFavorite)
    }

    // Sort
    return result.sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      } else {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      }
    })
  }, [entries, filterType, filterValue, sortOrder])

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Timeline</h1>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <FilterButton
            active={filterType === 'all'}
            onClick={() => {
              setFilterType('all')
              setFilterValue('')
            }}
          >
            All Entries
          </FilterButton>
          <FilterButton
            active={filterType === 'favorite'}
            onClick={() => {
              setFilterType('favorite')
              setFilterValue('')
            }}
          >
            ❤️ Favorites
          </FilterButton>

          {/* People Filter */}
          <div className="relative">
            <select
              value={filterType === 'person' ? filterValue : ''}
              onChange={(e) => {
                if (e.target.value) {
                  setFilterType('person')
                  setFilterValue(e.target.value)
                }
              }}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-8 cursor-pointer"
            >
              <option value="">Filter by person...</option>
              {allPeople.map((person) => (
                <option key={person.id} value={person.id}>
                  👤 {person.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-3 w-4 h-4 pointer-events-none text-gray-400" />
          </div>

          {/* Emotion Filter */}
          <div className="relative">
            <select
              value={filterType === 'emotion' ? filterValue : ''}
              onChange={(e) => {
                if (e.target.value) {
                  setFilterType('emotion')
                  setFilterValue(e.target.value)
                }
              }}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-8 cursor-pointer"
            >
              <option value="">Filter by emotion...</option>
              {emotions.map((emotion) => (
                <option key={emotion} value={emotion}>
                  {emotion}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-3 w-4 h-4 pointer-events-none text-gray-400" />
          </div>

          {/* Theme Filter */}
          <div className="relative">
            <select
              value={filterType === 'theme' ? filterValue : ''}
              onChange={(e) => {
                if (e.target.value) {
                  setFilterType('theme')
                  setFilterValue(e.target.value)
                }
              }}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-8 cursor-pointer"
            >
              <option value="">Filter by theme...</option>
              {allThemes.map((theme) => (
                <option key={theme.id} value={theme.id}>
                  🏷️ {theme.themeName}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-3 w-4 h-4 pointer-events-none text-gray-400" />
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Sort:</span>
          <button
            onClick={() => setSortOrder('newest')}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              sortOrder === 'newest'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            Newest
          </button>
          <button
            onClick={() => setSortOrder('oldest')}
            className={`px-3 py-1 rounded text-sm transition-colors ${
              sortOrder === 'oldest'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            Oldest
          </button>
        </div>
      </div>

      {/* Entries List */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <p className="text-lg">No entries found.</p>
          </div>
        ) : (
          filteredEntries.map((entry) => (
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
                    className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                  >
                    👤 {person.name}
                  </span>
                ))}
                {entry.extractedThemes?.slice(0, 3).map((theme) => (
                  <span
                    key={theme.id}
                    className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full"
                  >
                    🏷️ {theme.themeName}
                  </span>
                ))}
                {entry.mood && (
                  <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                    {entry.mood}
                  </span>
                )}
              </div>
            </Link>
          ))
        )}
      </div>

      {/* Summary */}
      {filteredEntries.length > 0 && (
        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-center">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Showing <strong>{filteredEntries.length}</strong> of <strong>{entries.length}</strong>{' '}
            entries
          </p>
        </div>
      )}
    </div>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${
        active
          ? 'bg-blue-600 text-white'
          : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700'
      }`}
    >
      {children}
    </button>
  )
}
