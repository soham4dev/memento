import { create } from 'zustand'
import { JournalEntry, User, UserSettings } from './types'
import { mockUser, mockEntries } from './mock-data'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  signup: (email: string, password: string) => void
  logout: () => void
}

interface AppState {
  entries: JournalEntry[]
  currentEntry: JournalEntry | null
  settings: UserSettings
  updateEntry: (entry: JournalEntry) => void
  addEntry: (entry: JournalEntry) => void
  setCurrentEntry: (entry: JournalEntry | null) => void
  deleteEntry: (id: string) => void
  toggleFavorite: (id: string) => void
  updateSettings: (settings: Partial<UserSettings>) => void
}

// Mock auth store
export const useAuth = create<AuthState>((set) => ({
  user: mockUser,
  isAuthenticated: true,
  login: (_email: string, _password: string) => {
    set({ user: mockUser, isAuthenticated: true })
  },
  signup: (_email: string, _password: string) => {
    set({ user: mockUser, isAuthenticated: true })
  },
  logout: () => {
    set({ user: null, isAuthenticated: false })
  },
}))

// Mock app store
export const useAppStore = create<AppState>((set, get) => ({
  entries: mockEntries,
  currentEntry: null,
  settings: {
    userId: mockUser.id,
    aiEnabled: true,
    aiPeopleExtraction: true,
    aiEmotionDetection: true,
    e2eEncryptionEnabled: true,
    notificationsEnabled: false,
    darkMode: false,
    weeklyDigestEnabled: true,
  },
  updateEntry: (entry: JournalEntry) => {
    const entries = get().entries.map((e) => (e.id === entry.id ? entry : e))
    set({ entries, currentEntry: entry })
  },
  addEntry: (entry: JournalEntry) => {
    set({ entries: [entry, ...get().entries] })
  },
  setCurrentEntry: (entry: JournalEntry | null) => {
    set({ currentEntry: entry })
  },
  deleteEntry: (id: string) => {
    set({ entries: get().entries.filter((e) => e.id !== id) })
  },
  toggleFavorite: (id: string) => {
    const entries = get().entries.map((e) =>
      e.id === id ? { ...e, isFavorite: !e.isFavorite } : e
    )
    set({ entries })
  },
  updateSettings: (newSettings: Partial<UserSettings>) => {
    set({ settings: { ...get().settings, ...newSettings } })
  },
}))
