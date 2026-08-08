export type User = {
  id: string
  email: string
  createdAt: Date
  subscriptionTier: 'free' | 'premium'
}

export type JournalEntry = {
  id: string
  userId: string
  title?: string
  content: string
  contentHtml: string
  createdAt: Date
  updatedAt: Date
  wordCount: number
  characterCount: number
  mood?: string
  isFavorite: boolean
  isDraft: boolean
  extractedPeople?: ExtractedPerson[]
  extractedThemes?: ExtractedTheme[]
  extractedEmotions?: DetectedEmotion[]
  relatedEntries?: JournalEntry[]
}

export type ExtractedPerson = {
  id: string
  name: string
  relationshipType: 'friend' | 'family' | 'colleague' | 'romantic' | 'acquaintance' | 'other'
  firstMentionedAt: Date
  lastMentionedAt: Date
  mentionCount: number
  isUserCreated: boolean
  mentionContexts: string[]
}

export type ExtractedTheme = {
  id: string
  themeName: string
  mentionCount: number
  firstMentionedAt: Date
  lastMentionedAt: Date
  trendingDirection: 'up' | 'down' | 'stable'
}

export type DetectedEmotion = {
  id: string
  emotionType: string
  confidence: number
  context?: string
}

export type Timeline = {
  entries: JournalEntry[]
  totalCount: number
  page: number
  pageSize: number
}

export type MemoryType =
  | 'on-this-day'
  | 'this-month-across-years'
  | 'year-in-review'
  | 'random'
  | 'favorite'

export type Memory = {
  id: string
  type: MemoryType
  entries: JournalEntry[]
  context?: string
  generatedAt: Date
}

export type SearchResult = {
  entries: JournalEntry[]
  totalCount: number
  query: string
  searchType: 'keyword' | 'semantic' | 'advanced'
}

export type RelationshipGraph = {
  people: ExtractedPerson[]
  themes: ExtractedTheme[]
  locations: string[]
  totalPeople: number
  totalThemes: number
}

export type UserSettings = {
  userId: string
  aiEnabled: boolean
  aiPeopleExtraction: boolean
  aiEmotionDetection: boolean
  e2eEncryptionEnabled: boolean
  notificationsEnabled: boolean
  darkMode: boolean
  weeklyDigestEnabled: boolean
}

export type InsightType = 'yearly-summary' | 'people-timeline' | 'theme-analysis' | 'emotional-arc'

export type Insight = {
  id: string
  userId: string
  insightType: InsightType
  timePeriod: string
  data: Record<string, any>
  generatedAt: Date
}
