import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SEO from '../components/Common/SEO'
import AdSensePlaceholder from '../components/Common/AdSensePlaceholder'
import ArticleCard from '../components/Common/ArticleCard'
import { forexAPI } from '../services/api'

export default function ArticlePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [relatedArticles, setRelatedArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true)
        // Fetch article - using mock data for demo
        const mockArticles = getMockArticles()
        const foundArticle = mockArticles.find(a => a.id === parseInt(id))
        
        if (foundArticle) {
          setArticle(foundArticle)
          // Get related articles
          setRelatedArticles(mockArticles.filter(a => a.id !== foundArticle.id).slice(0, 3))
        } else {
          navigate('/')
        }
      } catch (err) {
        console.error('Error fetching article:', err)
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [id, navigate])

  const getMockArticles = () => [
    {
      id: 1,
      title: 'EUR/USD Breaks Resistance: Key Levels to Watch',
      description: 'Analysis of EUR/USD bullish breakout and potential targets for traders.',
      content: `EUR/USD has successfully broken above the 1.0850 resistance level, signaling strong bullish momentum. 

Key Technical Levels:
- Immediate Target: 1.0900
- Secondary Target: 1.0950
- Support: 1.0800

The pair has been consolidating for three weeks before this breakout, indicating strong accumulation. Volume has increased significantly on this move, confirming the strength of the rally.

Trading Recommendations:
1. Enter long positions on pullbacks to 1.0850
2. Set stop loss below 1.0800
3. Take profits at 1.0900 and 1.0950

Macro Factors:
- ECB maintaining hawkish stance
- USD weakness on soft inflation data
- Risk-on sentiment supporting rallies

Monitor upcoming economic data from the Eurozone and United States for potential volatility.`,
      type: 'forex_news',
      sentiment: 'long',
      tags: ['EUR/USD', 'Technical Analysis', 'Resistance', 'Breakout'],
      timestamp: new Date().toISOString(),
      readTime: 7,
      author: 'John Smith'
    },
    {
      id: 2,
      title: 'GBP/USD Reverses from Support - Short Opportunity',
      description: 'GBP/USD showing reversal signals from key support zone.',
      content: `GBP/USD has rejected the 1.2500 support level and is heading lower...`,
      type: 'trading_insight',
      sentiment: 'short',
      tags: ['GBP/USD', 'Support', 'Short Trade'],
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      readTime: 5,
      author: 'Jane Doe'
    },
    {
      id: 3,
      title: 'USD/JPY: Risk-On Sentiment Supports Higher Moves',
      description: 'Risk appetite strengthens as USD/JPY rallies to new highs.',
      content: `Global risk sentiment has improved, supporting USD strength...`,
      type: 'market_analysis',
      sentiment: 'long',
      tags: ['USD/JPY', 'Risk-On', 'Bullish'],
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      readTime: 6,
      author: 'Mike Johnson'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-700 border-t-forex-long rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading article...</p>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Article not found</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-slate-950">
      <SEO 
        title={article.title}
        description={article.description}
        canonical={`https://forexprotips.com/article/${article.id}`}
        keywords={article.tags?.join(', ')}
      />

      <div className="container-responsive py-12">
        <div className="mb-8">
          <button 
            onClick={() => navigate('/')}
            className="text-forex-long hover:text-green-400 font-medium mb-6 inline-flex items-center gap-2"
          >
            ← Back to Articles
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Article Content */}
          <article className="lg:col-span-3">
            {/* Article Header */}
            <header className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {article.tags?.map((tag, idx) => (
                  <span key={idx} className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-slate-400 border-b border-slate-800 pb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm">By</span>
                  <span className="font-semibold text-white">{article.author || 'Forex ProTips'}</span>
                </div>
                <span className="text-sm">{formatDate(article.timestamp)}</span>
                <span className="text-sm">{article.readTime} min read</span>
              </div>
            </header>

            {/* AdSense - Top of Article */}
            <div className="mb-8">
              <AdSensePlaceholder position="inline" />
            </div>

            {/* Article Content */}
            <div className="prose prose-invert max-w-none mb-12">
              <div className="text-slate-300 leading-relaxed whitespace-pre-line">
                {article.content}
              </div>
            </div>

            {/* Author Bio */}
            <div className="card p-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-forex-long to-forex-short rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">💼</span>
                </div>
                <div>
                  <h4 className="font-bold text-white">{article.author || 'Forex ProTips Team'}</h4>
                  <p className="text-slate-400 text-sm">Professional Forex Analyst & Trading Strategist</p>
                  <p className="text-slate-500 text-sm mt-1">
                    Expert in technical analysis and market sentiment. Follow for daily insights.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 mb-12 text-center">
              <h3 className="text-xl font-bold text-white mb-2">Enjoyed this analysis?</h3>
              <p className="text-slate-400 mb-6">Subscribe to get daily trading insights and analysis directly to your inbox.</p>
              <button className="btn-primary">Subscribe to Newsletter</button>
            </div>

            {{/* AdSense - Bottom of Article */}}
            <div className="mb-12">
              <AdSensePlaceholder position="inline" />
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Sentiment Box */}
            <div className="card p-6 sticky top-24">
              <h4 className="font-bold text-white mb-4">Trade Sentiment</h4>
              <div className="flex items-center gap-4 mb-6">
                <div className={`px-4 py-2 rounded-lg font-semibold ${
                  article.sentiment === 'long' ? 'bg-forex-long/20 text-forex-long' : 
                  article.sentiment === 'short' ? 'bg-forex-short/20 text-forex-short' :
                  'bg-forex-neutral/20 text-forex-neutral'
                }`}>
                  {article.sentiment?.toUpperCase() || 'NEUTRAL'}
                </div>
              </div>
              <p className="text-sm text-slate-400">
                The sentiment for this analysis is {article.sentiment}, indicating {
                  article.sentiment === 'long' ? 'bullish momentum' :
                  article.sentiment === 'short' ? 'bearish pressure' :
                  'consolidation'
                } in the market.
              </p>
            </div>

            {/* AdSense Sidebar */}
            <AdSensePlaceholder position="sidebar" />

            {/* Related Articles */}
            <div>
              <h4 className="font-bold text-white mb-4">Related Articles</h4>
              <div className="space-y-4">
                {relatedArticles.map((related) => (
                  <div key={related.id} className="card p-4 group cursor-pointer hover:border-slate-600">
                    <h5 className="font-semibold text-white text-sm group-hover:text-forex-long transition-colors line-clamp-2 mb-2">
                      {related.title}
                    </h5>
                    <p className="text-xs text-slate-500">{related.readTime} min read</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Recommended Articles Section */}
      <section className="container-responsive py-16 border-t border-slate-800">
        <h2 className="text-2xl font-bold text-white mb-8">More Articles</h2>
        <div className="article-grid">
          {relatedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  )
}
