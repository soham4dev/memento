'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { formatDistanceToNow } from 'date-fns'
import { Users, TrendingUp } from 'lucide-react'

export default function PeoplePage() {
  const { entries } = useAppStore()

  // Extract and aggregate people
  const peopleData = useMemo(() => {
    const peopleMap = new Map()

    entries.forEach((entry) => {
      entry.extractedPeople?.forEach((person) => {
        if (!peopleMap.has(person.id)) {
          peopleMap.set(person.id, {
            ...person,
            totalMentions: 0,
            entries: [],
            emotions: [],
          })
        }
        const existing = peopleMap.get(person.id)
        existing.totalMentions++
        existing.entries.push(entry)
        entry.extractedEmotions?.forEach((e) => {
          if (!existing.emotions.includes(e.emotionType)) {
            existing.emotions.push(e.emotionType)
          }
        })
      })
    })

    return Array.from(peopleMap.values())
      .sort((a, b) => b.totalMentions - a.totalMentions)
  }, [entries])

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          People in Your Life
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Discover who matters to you and how your relationships have evolved.
        </p>
      </div>

      {peopleData.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p className="text-lg">No people found yet. Start journaling to discover relationships.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {peopleData.map((person) => (
            <div
              key={person.id}
              className="p-6 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {person.name}
                  </h2>

                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mb-3">
                    <span className="capitalize font-medium">
                      {person.relationshipType}
                    </span>
                    <span>•</span>
                    <span>
                      Mentioned {person.totalMentions} time
                      {person.totalMentions !== 1 ? 's' : ''}
                    </span>
                    <span>•</span>
                    <span>
                      Last mentioned {formatDistanceToNow(
                        new Date(person.lastMentionedAt),
                        { addSuffix: true }
                      )}
                    </span>
                  </div>

                  {/* Contexts */}
                  {person.mentionContexts && person.mentionContexts.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Common contexts:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {person.mentionContexts.slice(0, 5).map((context: string, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 text-xs rounded"
                          >
                            {context}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Emotions */}
                  {person.emotions && person.emotions.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                        Emotions in entries:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {person.emotions.slice(0, 5).map((emotion: string, i: number) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded"
                          >
                            {emotion}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href={`/dashboard/timeline?person=${person.id}`}
                  className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors whitespace-nowrap"
                >
                  View Entries
                </Link>
              </div>

              {/* Trend */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700">
                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                  <TrendingUp className="w-3 h-3" />
                  <span>Relationship importance: {Math.round((person.totalMentions / Math.max(...peopleData.map(p => p.totalMentions))) * 100)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      {peopleData.length > 0 && (
        <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-lg border border-blue-200 dark:border-blue-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Relationship Overview
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatItem
              label="Total People"
              value={peopleData.length}
            />
            <StatItem
              label="Most Mentioned"
              value={peopleData[0]?.name || 'N/A'}
            />
            <StatItem
              label="Relationship Types"
              value={new Set(peopleData.map(p => p.relationshipType)).size}
            />
            <StatItem
              label="Total Mentions"
              value={peopleData.reduce((sum, p) => sum + p.totalMentions, 0)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
        {label}
      </p>
      <p className="text-xl font-bold text-gray-900 dark:text-white">
        {value}
      </p>
    </div>
  )
}
