'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { formatDistanceToNow } from 'date-fns'
import { Search, Heart } from 'lucide-react'

export default function SearchPage() {
  const { entries } = useAppStore()
  const [query, setQuery] = useState('')
  const [searchType, setSearchType] = useState<'keyword' | 'semantic'>('keyword')

  // Simple search implementation
  const searchResults = useMemo(() => {
    if (!query.trim()) return []

    const lowerQuery = query.toLowerCase()

    return entries.filter((entry) => {
      if (searchType === 'keyword') {
        return (
          entry.content.toLowerCase().includes(lowerQuery) ||
          (entry.title?.toLowerCase().includes(lowerQuery) ?? false) ||
          entry.mood?.toLowerCase().includes(lowerQuery) ||
          entry.extractedPeople?.some((p) =>
            p.name.toLowerCase().includes(lowerQuery)
          ) ||
          entry.extractedThemes?.some((t) =>
            t.themeName.toLowerCase().includes(lowerQuery)
          )
        )
      } else {
        // Semantic search - simplified implementation
        // In real app, would use embeddings
        const semanticKeywords = {
          'proud|proud of|achievement|accomplished|success': ['proud', 'achievement', 'success', 'accomplished'],
          'anxious|worried|nervous|stressed': ['anxious', 'worried', 'nervous', 'stressed', 'anxiety'],
          'sad|depressed|down|unhappy|lonely': ['sad', 'depressed', 'lonely', 'unhappy'],
          'grateful|thankful|appreciation|blessed': ['grateful', 'thankful', 'appreciation', 'blessed'],
          'excited|thrilled|happy|joy|wonderful': ['excited', 'happy', 'joy', 'wonderful', 'thrilled'],
        }

        for (const [keywords] of Object.entries(semanticKeywords)) {
          if (keywords.includes(lowerQuery)) {
            return entry.extractedEmotions?.some((e) => keywords.includes(e.emotionType)) ??
              false
          }
        }

        return false
      }
    })
  }, [query, searchType, entries])

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Search</h1>

      {/* Search Box */}
      <div className="mb-8">
        <div className="relative mb-4">
          <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by keyword, person, emotion, theme..."
            className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
            autoFocus
          />
        </div>

        {/* Search Type Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setSearchType('keyword')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              searchType === 'keyword'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            Keyword Search
          </button>
          <button
            onClick={() => setSearchType('semantic')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              searchType === 'semantic'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
            }`}
          >
            Semantic Search
          </button>
        </div>
      </div>

      {/* Results */}
      <div>
        {query && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{query}"
          </p>
        )}

        <div className="space-y-4">
          {searchResults.length === 0 && query ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg">No entries found.</p>
              <p className="text-sm mt-2">Try different keywords or check your spelling.</p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg">Try searching for:</p>
              <ul className="mt-4 text-sm space-y-1">
                <li>• Names of people (e.g., "Sarah")</li>
                <li>• Topics (e.g., "travel", "work")</li>
                <li>• Emotions (e.g., "excited", "anxious")</li>
                <li>• Words from your entries</li>
              </ul>
            </div>
          ) : (
            searchResults.map((entry) => (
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
      </div>
    </div>
  )
}
