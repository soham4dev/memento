'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore, useAuth } from '@/lib/store'
import { generateId } from '@/lib/utils'
import { format } from 'date-fns'
import { Heart, Save, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const moodOptions = [
  { value: 'grateful', emoji: '🙏', label: 'Grateful' },
  { value: 'excited', emoji: '🎉', label: 'Excited' },
  { value: 'content', emoji: '😌', label: 'Content' },
  { value: 'anxious', emoji: '😰', label: 'Anxious' },
  { value: 'reflective', emoji: '🤔', label: 'Reflective' },
  { value: 'sad', emoji: '😢', label: 'Sad' },
  { value: 'confident', emoji: '💪', label: 'Confident' },
]

export default function WritePage() {
  const router = useRouter()
  const { user } = useAuth()
  const { addEntry } = useAppStore()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [mood, setMood] = useState<string>('')
  const [isFavorite, setIsFavorite] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const wordCount = content.split(/\s+/).filter(Boolean).length
  const characterCount = content.length

  const handleSave = async () => {
    if (!content.trim()) {
      alert('Please write something before saving.')
      return
    }

    setIsSaving(true)

    // Simulate AI processing
    const extractedPeople: any[] = []
    const extractedThemes: any[] = []
    const extractedEmotions: any[] = []

    // Simple keyword extraction (in real app, this would be AI-powered)
    if (content.toLowerCase().includes('sarah')) {
      extractedPeople.push({
        id: 'person-1',
        name: 'Sarah',
        relationshipType: 'friend' as const,
        firstMentionedAt: new Date(),
        lastMentionedAt: new Date(),
        mentionCount: 1,
        isUserCreated: false,
        mentionContexts: ['mentioned in entry'],
      })
    }

    const newEntry = {
      id: generateId(),
      userId: user!.id,
      title: title || undefined,
      content,
      contentHtml: `<p>${content}</p>`,
      createdAt: new Date(),
      updatedAt: new Date(),
      wordCount,
      characterCount,
      mood: mood || undefined,
      isFavorite,
      isDraft: false,
      extractedPeople,
      extractedThemes,
      extractedEmotions,
    }

    addEntry(newEntry)

    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsSaving(false)

    router.push('/dashboard')
  }

  return (
    <div className="h-full bg-white dark:bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-slate-700 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </Link>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {format(new Date(), 'MMMM dd, yyyy')}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              {wordCount} words • {characterCount} characters
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
        >
          <Save className="w-5 h-5" />
          {isSaving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-2xl mx-auto">
          {/* Title Input */}
          <input
            type="text"
            placeholder="Optional: Give this entry a title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-3xl font-bold text-gray-900 dark:text-white mb-6 bg-transparent border-none focus:outline-none placeholder-gray-400"
          />

          {/* Content Editor */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write freely. What's on your mind? What happened today? What are you feeling?"
            className="w-full h-96 text-lg text-gray-900 dark:text-white bg-transparent border-none focus:outline-none resize-none placeholder-gray-400"
          />
        </div>
      </div>

      {/* Footer with Mood and Favorite */}
      <div className="border-t border-gray-200 dark:border-slate-700 px-8 py-6 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {/* Mood Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              How are you feeling?
            </span>
            <div className="flex gap-2">
              {moodOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setMood(mood === option.value ? '' : option.value)}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    mood === option.value
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                      : 'bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-600'
                  }`}
                  title={option.label}
                >
                  {option.emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Favorite Button */}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-3 rounded-lg transition-all ${
              isFavorite
                ? 'bg-red-100 dark:bg-red-900/30'
                : 'bg-white dark:bg-slate-700 hover:bg-gray-100 dark:hover:bg-slate-600'
            }`}
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-400'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}
