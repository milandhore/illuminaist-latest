import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen } from 'lucide-react'

export default function NotFoundPage() {
  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Page Not Found | IlluminAIst'
    const robots = document.querySelector('meta[name="robots"]')
    if (robots) robots.setAttribute('content', 'noindex, nofollow')

    return () => {
      document.title = previousTitle
      robots?.setAttribute('content', 'index, follow')
    }
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-500 mb-3">404 · Not Found</p>
      <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
        The page you requested does not exist or may have moved. You can return to the homepage or explore our published AI engineering articles.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-slate-950 transition-all hover:opacity-95"
          style={{ background: 'linear-gradient(135deg, #e66b2c, #FFB800)' }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500 transition-colors"
        >
          <BookOpen size={15} /> Browse Articles
        </Link>
      </div>
    </div>
  )
}
