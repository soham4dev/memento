import Link from 'next/link'
import { BookOpen, Heart, Users, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Memento
          </h1>
          <Link
            href="/dashboard"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Enter App
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
          Your Life Told Back to You
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
          A premium journaling app that grows with you. Track memories, discover patterns, understand yourself better.
        </p>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg"
        >
          <BookOpen className="w-6 h-6" />
          Start Journaling
        </Link>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-16">
            Why Memento
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Heart className="w-8 h-8 text-red-500" />}
              title="No Streak Pressure"
              description="Your journal grows with meaning, not guilt. Miss a day? No problem."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-blue-500" />}
              title="Understand Relationships"
              description="Discover who matters in your life and how your relationships evolve."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-yellow-500" />}
              title="Personal Intelligence"
              description="AI learns your patterns. Find entries by emotion, theme, or person."
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8 text-purple-500" />}
              title="Your Data, Your Rules"
              description="Full export, end-to-end encryption, complete privacy control."
            />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
            The Problem with Other Journaling Apps
          </h3>

          <div className="space-y-4">
            <Problem
              title="Streak Guilt"
              description="Miss a day? Suddenly you feel like you've failed. Streaks make journaling feel like a productivity task instead of a meaningful practice."
            />
            <Problem
              title="Invisible Relationships"
              description="You write about people constantly, but your app doesn't understand who matters. No way to see how relationships have evolved."
            />
            <Problem
              title="Shallow Retrospection"
              description="'On this day' features are superficial. You can't really explore your life or discover patterns in your writing."
            />
            <Problem
              title="Data Lock-In"
              description="Your most personal thoughts trapped inside an app with no way to export. Privacy is questionable."
            />
            <Problem
              title="Weak AI Integration"
              description="Generic wellness chatbots. No real understanding of your personal history or what you actually care about."
            />
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Memento Solves This
          </h3>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            We've built a journaling system that treats your archive as a personal knowledge system. It grows when you write. It learns who matters. It helps you understand yourself over time.
          </p>

          <ul className="text-left space-y-3 inline-block">
            <li className="flex items-start gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-gray-700 dark:text-gray-300">
                <strong>No streaks.</strong> Only meaningful accumulation.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-gray-700 dark:text-gray-300">
                <strong>Relationship intelligence.</strong> Discover who you care about.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-gray-700 dark:text-gray-300">
                <strong>Deep retrospection.</strong> Explore your life across years.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              <span className="text-gray-700 dark:text-gray-300">
                <strong>Complete privacy.</strong> Export anytime, E2E encrypted.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Ready to start reflecting?
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Try Memento free. Your first 30 days are on us.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg"
        >
          <BookOpen className="w-6 h-6" />
          Open Memento
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-slate-950 text-gray-400 py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p>
            Memento — A premium journaling app built by people who believe journaling should feel
            personal, not transactional.
          </p>
          <p className="text-xs mt-4">© 2024 Memento. Privacy first. Always.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 bg-gray-50 dark:bg-slate-700 rounded-lg border border-gray-200 dark:border-slate-600">
      <div className="mb-4">{icon}</div>
      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h4>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

function Problem({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg border-l-4 border-red-600 dark:border-red-500">
      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h4>
      <p className="text-gray-700 dark:text-gray-300 text-sm">{description}</p>
    </div>
  )
}
