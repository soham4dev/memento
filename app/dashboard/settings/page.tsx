'use client'

import { useAppStore, useAuth } from '@/lib/store'
import { Download, Trash2, Lock, Settings } from 'lucide-react'

export default function SettingsPage() {
  const { user, logout } = useAuth()
  const { settings, updateSettings, entries } = useAppStore()

  const handleExport = (format: 'json' | 'markdown' | 'pdf') => {
    if (format === 'json') {
      const data = JSON.stringify(
        {
          exportDate: new Date().toISOString(),
          user: { email: user?.email, id: user?.id },
          entriesCount: entries.length,
          entries: entries,
        },
        null,
        2
      )
      downloadFile(data, 'memento-journal.json', 'application/json')
    } else if (format === 'markdown') {
      let markdown = '# My Memento Journal\n\n'
      markdown += `Exported: ${new Date().toLocaleDateString()}\n\n`

      entries.forEach((entry) => {
        markdown += `## ${entry.title || 'Untitled'}\n\n`
        markdown += `**Date:** ${new Date(entry.createdAt).toLocaleDateString()}\n\n`
        if (entry.mood) markdown += `**Mood:** ${entry.mood}\n\n`
        markdown += entry.content + '\n\n---\n\n'
      })

      downloadFile(markdown, 'memento-journal.md', 'text/markdown')
    }
  }

  const handleDeleteAllData = () => {
    if (
      confirm(
        'Are you absolutely sure? This will permanently delete all your entries and cannot be undone.'
      )
    ) {
      // In real app, would call API to delete
      alert('Data deletion initiated. Your entries will be removed within 24 hours.')
    }
  }

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

      {/* Account Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Account
        </h2>

        <div className="space-y-4 bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-slate-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Account Type
            </label>
            <div className="px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-slate-600">
              <span className="capitalize font-semibold">{user?.subscriptionTier} Account</span>
              {user?.subscriptionTier === 'free' && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  Upgrade to Premium for advanced AI features
                </p>
              )}
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
          >
            Logout
          </button>
        </div>
      </section>

      {/* Privacy & Security */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Privacy & Security
        </h2>

        <div className="space-y-4 bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <ToggleSetting
            label="AI Features"
            description="Allow AI to extract people, emotions, and themes from your entries"
            enabled={settings.aiEnabled}
            onChange={(value) => updateSettings({ aiEnabled: value })}
          />

          {settings.aiEnabled && (
            <>
              <ToggleSetting
                label="People Extraction"
                description="Automatically identify and track people mentioned in entries"
                enabled={settings.aiPeopleExtraction}
                onChange={(value) => updateSettings({ aiPeopleExtraction: value })}
                indented
              />

              <ToggleSetting
                label="Emotion Detection"
                description="Analyze writing tone to detect emotions and sentiments"
                enabled={settings.aiEmotionDetection}
                onChange={(value) => updateSettings({ aiEmotionDetection: value })}
                indented
              />
            </>
          )}

          <ToggleSetting
            label="End-to-End Encryption"
            description="All entries are encrypted before leaving your device"
            enabled={settings.e2eEncryptionEnabled}
            onChange={(value) => updateSettings({ e2eEncryptionEnabled: value })}
          />

          <ToggleSetting
            label="Notifications"
            description="Receive gentle reminders and weekly digests"
            enabled={settings.notificationsEnabled}
            onChange={(value) => updateSettings({ notificationsEnabled: value })}
          />

          <ToggleSetting
            label="Weekly Digest"
            description="Get a summary of your week (requires notifications)"
            enabled={settings.weeklyDigestEnabled && settings.notificationsEnabled}
            onChange={(value) => updateSettings({ weeklyDigestEnabled: value })}
            disabled={!settings.notificationsEnabled}
          />
        </div>
      </section>

      {/* Data Export */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <Download className="w-5 h-5" />
          Data Export
        </h2>

        <div className="space-y-4 bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Export all your journal data in open, readable formats. Your data belongs to you.
          </p>

          <div className="space-y-2">
            <button
              onClick={() => handleExport('json')}
              className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-left flex items-center justify-between"
            >
              <span>Export as JSON</span>
              <Download className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleExport('markdown')}
              className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium text-left flex items-center justify-between"
            >
              <span>Export as Markdown</span>
              <Download className="w-5 h-5" />
            </button>

            <button
              onClick={() => alert('PDF export coming soon!')}
              disabled
              className="w-full px-4 py-3 bg-gray-300 dark:bg-slate-600 text-gray-600 dark:text-gray-400 rounded-lg cursor-not-allowed font-medium text-left flex items-center justify-between opacity-50"
            >
              <span>Export as PDF (Coming Soon)</span>
              <Download className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
            <p className="text-xs text-blue-800 dark:text-blue-200">
              💡 Your data is encrypted and never sold. You can export anytime and import into other
              tools.
            </p>
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section>
        <h2 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-6 flex items-center gap-2">
          <Trash2 className="w-5 h-5" />
          Danger Zone
        </h2>

        <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-lg border-2 border-red-200 dark:border-red-800">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Delete All Data</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Permanently delete all your entries, people, and journal data. This cannot be undone.
          </p>

          <button
            onClick={handleDeleteAllData}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
          >
            Delete Everything
          </button>
        </div>
      </section>

      {/* Footer Info */}
      <div className="mt-8 p-4 bg-gray-100 dark:bg-slate-800 rounded-lg text-xs text-gray-600 dark:text-gray-400">
        <p>
          <strong>Privacy Notice:</strong> Memento is designed with privacy-first principles. We
          don't sell your data, track you across the web, or use dark patterns. Your journal
          belongs to you.
        </p>
      </div>
    </div>
  )
}

function ToggleSetting({
  label,
  description,
  enabled,
  onChange,
  indented,
  disabled,
}: {
  label: string
  description: string
  enabled: boolean
  onChange: (value: boolean) => void
  indented?: boolean
  disabled?: boolean
}) {
  return (
    <div className={`flex items-start justify-between ${indented ? 'ml-6 pl-4 border-l-2 border-gray-300 dark:border-slate-600' : ''}`}>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
        <p className="text-xs text-gray-600 dark:text-gray-400">{description}</p>
      </div>
      <button
        onClick={() => !disabled && onChange(!enabled)}
        disabled={disabled}
        className={`ml-4 flex-shrink-0 w-12 h-6 rounded-full transition-colors ${
          enabled
            ? 'bg-blue-600'
            : disabled
              ? 'bg-gray-300 dark:bg-slate-600'
              : 'bg-gray-300 dark:bg-slate-600'
        }`}
      >
        <div
          className={`w-5 h-5 rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}
