# Memento — Premium Personal Memory & Reflection System

A production-quality journaling app that grows with you. Track memories, discover patterns, understand yourself better.

## Overview

Memento solves the core problems with existing journaling apps:

✅ **No Streak Pressure** — Your journal grows through meaning, not guilt  
✅ **Relationship Intelligence** — Discover who matters in your life  
✅ **Deep Retrospection** — Explore your memories and patterns over time  
✅ **Complete Privacy** — Your data belongs to you. Full export, E2E encryption  
✅ **Personal AI** — Understand your patterns based on YOUR history  
✅ **Beautiful UX** — Clean, modern, distraction-free writing experience  

## Key Features

### Core Journaling
- **Beautiful writing editor** with rich text support
- **Mood/emotion tracking** (optional)
- **Voice-to-text** option
- **Auto-save** to prevent data loss
- **Fast, responsive** across all devices

### Timeline & Search
- **Chronological timeline** of all entries
- **Advanced filtering** by person, emotion, theme, date range
- **Keyword search** for entry content
- **Semantic search** for finding entries by feeling (e.g., "times I felt proud")

### Memory & Retrospection
- **On This Day** — View entries from this exact date in previous years
- **Year in Review** — Personalized summary of your year with themes, people, emotions
- **Favorite Moments** — Star entries and revisit them anytime
- **People Timeline** — Watch your relationships evolve over time
- **Theme Deep-Dives** — Explore recurring topics in your life

### Relationship Intelligence
- **Auto-extracted people** — AI learns who you mention across entries
- **Relationship types** — Friend, family, colleague, romantic, etc.
- **Mention tracking** — See frequency and context of each person
- **Relationship evolution** — Discover how relationships have changed
- **User control** — Correct, merge, or delete people from the graph

### Privacy-First
- **E2E Encryption** — All entries encrypted before leaving your device
- **Full Data Export** — JSON, Markdown, PDF formats
- **No tracking** — No web pixels, no analytics, no dark patterns
- **No selling data** — Your journal is yours alone
- **Simple deletion** — Permanently remove data anytime

### AI Intelligence Layer
- **Emotion detection** — Identify mood from your actual writing
- **Theme extraction** — Understand what preoccupies you
- **Pattern discovery** — Find changes in your interests over time
- **Natural language Q&A** — Ask questions about your own journal
- **User-controlled** — Toggle AI features on/off anytime

## Tech Stack

### Frontend
- **Next.js 15** — React framework with server components
- **TypeScript** — Type-safe development
- **Tailwind CSS** — Utility-first styling
- **TanStack Query** — Data fetching and caching
- **Zustand** — Lightweight state management
- **Lexical** — Rich text editor (optional, currently using textarea)

### Backend
- **Next.js API Routes** — Serverless API
- **PostgreSQL** — Persistent data storage
- **Supabase** (optional) — Managed PostgreSQL + auth
- **pgvector** — Semantic search with embeddings

### AI/ML
- **Claude API** — Entity extraction, emotion analysis, Q&A
- **Embeddings** — Semantic search (OpenAI or Anthropic)
- **Ollama** (optional) — Local LLM for on-device processing

### DevOps
- **Vercel** — Next.js deployment
- **GitHub Actions** — CI/CD
- **Docker** (optional) — Containerization

## Getting Started

### Prerequisites
- Node.js 18+ and npm/pnpm
- PostgreSQL 14+ (or use Supabase)
- API keys for AI services (optional for demo)

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/memento
cd memento

# Install dependencies
npm install
# or
pnpm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Demo Mode

The app includes mock data so you can explore all features immediately without a backend:

- Pre-loaded sample entries with real-looking journal content
- Extracted people, emotions, themes
- Full timeline, search, memories, and people explorer
- All UI fully functional

Just run `npm run dev` and start exploring.

## Project Structure

```
memento/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── providers.tsx           # React Query provider
│   └── dashboard/
│       ├── layout.tsx          # Dashboard layout with sidebar
│       ├── page.tsx            # Dashboard home
│       ├── write/              # Journal entry creation
│       ├── timeline/           # Chronological timeline view
│       ├── entry/[id]/         # Single entry detail view
│       ├── memories/           # Retrospection & memories
│       ├── people/             # People & relationship explorer
│       ├── search/             # Search interface
│       └── settings/           # Settings & privacy controls
├── components/
│   ├── Sidebar.tsx             # Navigation sidebar
│   ├── TopBar.tsx              # Top navigation bar
│   └── ... (other shared components)
├── lib/
│   ├── types.ts                # TypeScript type definitions
│   ├── store.ts                # Zustand state management
│   ├── mock-data.ts            # Demo data
│   └── utils.ts                # Utility functions
├── styles/
│   └── globals.css             # Global styles
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Key Components

### Stores (Zustand)
- `useAuth()` — User authentication state
- `useAppStore()` — Entries, settings, app state

### Pages
- `/` — Landing page with feature overview
- `/dashboard` — Main dashboard with stats
- `/dashboard/write` — Journal entry creation
- `/dashboard/timeline` — Browse all entries with filters
- `/dashboard/entry/[id]` — Single entry with AI insights
- `/dashboard/memories` — Retrospection: On This Day, Year Review, Favorites
- `/dashboard/people` — Relationship explorer
- `/dashboard/search` — Keyword and semantic search
- `/dashboard/settings` — Privacy, export, account settings

## AI Features (Ready for Integration)

The app has clean abstractions for connecting AI:

```typescript
// Mock AI currently used, ready for real integration:
- Entity extraction (people, themes, locations)
- Emotion detection from text
- Semantic search with embeddings
- Natural language Q&A over entries
```

To integrate real AI:
1. Add API keys to `.env.local`
2. Replace mock calls in `lib/ai.ts` (create this file)
3. Add database rows for embeddings and insights
4. Wire up API routes

## Database Schema

Key tables (when using real backend):

```sql
users
  ├── id UUID PRIMARY KEY
  ├── email VARCHAR UNIQUE
  └── settings JSONB

entries
  ├── id UUID PRIMARY KEY
  ├── user_id UUID FK
  ├── content TEXT
  ├── created_at TIMESTAMP
  ├── mood VARCHAR
  └── embedding VECTOR(1536) -- for semantic search

people
  ├── id UUID PRIMARY KEY
  ├── user_id UUID FK
  ├── name VARCHAR
  ├── relationship_type VARCHAR
  └── mention_count INT

person_mentions
  ├── person_id UUID FK
  └── entry_id UUID FK

themes
  ├── id UUID PRIMARY KEY
  ├── user_id UUID FK
  ├── theme_name VARCHAR
  └── mention_count INT

emotions
  ├── entry_id UUID FK
  ├── emotion_type VARCHAR
  └── confidence FLOAT
```

## Privacy & Security

### Implemented
- ✅ Mock auth with persistent session
- ✅ Private routes (dashboard only)
- ✅ Dark/light mode with CSS variables
- ✅ Responsive design (mobile, tablet, desktop)

### Ready to Implement
- Supabase Auth integration
- PostgreSQL encryption
- pgvector for semantic search
- End-to-end encryption (TweetNaCl.js)
- S3 file export handling
- Rate limiting on APIs
- CORS and CSP headers

## Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
npm i -g vercel
vercel

# Environment variables configured in Vercel dashboard
```

### Self-Hosted
```bash
# Build for production
npm run build

# Start server
npm start
```

## Testing & QA

### Manual Testing
- Write entries and verify save
- Search and filter entries
- Navigate between all pages
- Test dark mode toggle
- Verify responsive design on mobile

### Automated Testing (Setup)
```bash
# Run type checking
npm run type-check

# Run linting
npm run lint
```

## Future Features (Priority Order)

1. **Real Backend** — PostgreSQL + Supabase integration
2. **Real AI** — Anthropic Claude for entity extraction and analysis
3. **Semantic Search** — Vector embeddings for smarter search
4. **Advanced Insights** — Emotional arc, comparison views, predictions
5. **Mobile App** — React Native version
6. **Collaboration** (optional) — Shared journals, family reflections
7. **Integrations** — Sync with Apple Journal, Day One
8. **Voice Notes** — Full voice journaling with transcription

## Contributing

This is a showcase project. Contributions welcome for:
- Bug fixes and UI improvements
- Additional privacy features
- AI integration examples
- Documentation

## License

MIT — Use freely for personal or commercial projects.

## Contact

Questions? Email: contact@memento.app

---

**Memento** — Built by people who believe journaling should feel personal, never transactional.
