import { Link } from 'react-router-dom'

export default function ArticleCard({ article, featured = false }) {
  if (!article) return null

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getBadgeClass = (type) => {
    switch (type) {
      case 'long':
        return 'badge-long'
      case 'short':
        return 'badge-short'
      default:
        return 'badge-neutral'
    }
  }

  return (
    <Link
      to={`/article/${article.id}`}
      className={`card group overflow-hidden flex flex-col ${featured ? 'md:col-span-2' : ''}`}
    >
      {/* Image/Header Area */}
      <div className={`bg-gradient-to-br from-slate-700 to-slate-800 overflow-hidden ${featured ? 'h-48 md:h-64' : 'h-40'}`}>
        <div className="w-full h-full flex items-center justify-center group-hover:bg-slate-700 transition-colors">
          <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v4m3-12h-4m0 0V5m0 4v4m0-11l9 9" />
          </svg>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1">
        {/* Meta Information */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-slate-400">{formatDate(article.timestamp)}</span>
          <span className={`${getBadgeClass(article.sentiment)}`}>
            {article.sentiment || 'Analysis'}
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-bold text-slate-100 mb-2 group-hover:text-forex-long transition-colors line-clamp-2 ${featured ? 'text-xl md:text-2xl' : 'text-lg'}`}>
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-4 flex-1 line-clamp-3">
          {article.description || article.content?.substring(0, 150)}
        </p>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="text-xs bg-slate-700/50 text-slate-300 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer - Read More */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <span className="text-sm text-forex-long font-medium group-hover:translate-x-1 transition-transform">
            Read More →
          </span>
          <span className="text-xs text-slate-500">
            {article.readTime || '5'} min read
          </span>
        </div>
      </div>
    </Link>
  )
}
