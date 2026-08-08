'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { useParams } from 'next/navigation'
import { calculateReadingTime } from '@/lib/utils'
import { format } from 'date-fns'
import { ArrowLeft, Heart, Trash2, Edit2 } from 'lucide-react'
import { JournalEntry } from '@/lib/types'

export default function EntryPage() {
  const params = useParams()
  const { entries, toggleFavorite, deleteEntry } = useAppStore()
  const [entry, setEntry] = useState<JournalEntry | null>(null)

  useEffect(() => {
    const found = entries.find((e) => e.id === params.id)
    setEntry(found || null)
  }, [entries, params.id])

  if (!entry) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-600 dark:text-gray-400">Entry not found.</p>
        <Link href="/dashboard/timeline" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
          Back to timeline
        </Link>
      </div>
    )
  }

  const handleDelete = () => {
    if (confirm('Are you sure? This cannot be undone.')) {
      deleteEntry(entry.id)
      window.location.href = '/dashboard'
    }
  }

  return (
    <div className="p-8 bg-white dark:bg-slate-900 min-h-screen">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard/timeline"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to timeline
          </Link>

          <div className="flex items-start justify-between mb-4">
            <div>
              {entry.title && (
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {entry.title}
                </h1>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>{format(new Date(entry.createdAt), 'MMMM dd, yyyy')}</span>
                <span>•</span>
                <span>{calculateReadingTime(entry.wordCount)}</span>
                <span>•</span>
                <span>{entry.wordCount} words</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleFavorite(entry.id)}
                className="p-3 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Heart
                  className={`w-6 h-6 ${
                    entry.isFavorite
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-600 dark:text-gray-400'
                  }`}
                />
              </button>

              <Link
                href={`/dashboard/write`}
                className="p-3 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Edit2 className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </Link>

              <button
                onClick={handleDelete}
                className="p-3 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
              >
                <Trash2 className="w-6 h-6 text-gray-600 dark:text-gray-400 hover:text-red-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Mood */}
        {entry.mood && (
          <div className="mb-8 p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 rounded-lg">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Mood: <span className="capitalize font-semibold">{entry.mood}</span>
            </p>
          </div>
        )}

        {/* Content */}
        <div className="prose dark:prose-invert max-w-none mb-12">
          <div className="whitespace-pre-wrap text-lg text-gray-900 dark:text-gray-100 leading-relaxed">
            {entry.content}
          </div>
        </div>

        {/* Extracted Entities */}
        {((entry.extractedPeople?.length ?? 0) || (entry.extractedThemes?.length ?? 0) || (entry.extractedEmotions?.length ?? 0)) > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-slate-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              What the AI found
            </h2>

            <div className="space-y-6">
              {entry.extractedPeople && entry.extractedPeople.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    People
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {entry.extractedPeople.map((person) => (
                      <Link
                        key={person.id}
                        href={`/dashboard/people?person=${person.id}`}
                        className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                      >
                        👤 {person.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {entry.extractedThemes && entry.extractedThemes.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Themes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {entry.extractedThemes.map((theme) => (
                      <Link
                        key={theme.id}
                        href={`/dashboard/timeline?theme=${theme.id}`}
                        className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"
                      >
                        🏷️ {theme.themeName}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {entry.extractedEmotions && entry.extractedEmotions.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Emotions
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {entry.extractedEmotions.map((emotion) => (
                      <span
                        key={emotion.id}
                        className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm"
                      >
                        {emotion.emotionType} ({Math.round(emotion.confidence * 100)}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
