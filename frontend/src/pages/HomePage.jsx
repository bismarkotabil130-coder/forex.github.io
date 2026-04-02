import { useState, useEffect } from 'react'
import SEO from '../components/Common/SEO'
import ArticleCard from '../components/Common/ArticleCard'
import AdSensePlaceholder from '../components/Common/AdSensePlaceholder'
import { forexAPI } from '../services/api'

export default function HomePage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true)
        // Try to fetch from backend, with mock data fallback
        const data = await forexAPI.getAllArticles()
        
        if (!data || data.length === 0) {
          // Fallback mock data for demo purposes
          setArticles(getMockArticles())
        } else {
          setArticles(data)
        }
      } catch (err) {
        console.error('Error fetching articles:', err)
        setArticles(getMockArticles())
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  const getMockArticles = () => [
    {
      id: 1,
      title: 'EUR/USD Breaks Resistance: Key Levels to Watch',
      description: 'Analysis of EUR/USD bullish breakout and potential targets for traders.',
      content: 'EUR/USD has successfully broken above the 1.0850 resistance level...',
      type: 'forex_news',
      sentiment: 'long',
      tags: ['EUR/USD', 'Technical Analysis', 'Resistance'],
      timestamp: new Date().toISOString(),
      readTime: 5
    },
    {
      id: 2,
      title: 'GBP/USD Reverses from Support - Short Opportunity',
      description: 'GBP/USD showing reversal signals from key support zone.',
      content: 'GBP/USD has rejected the 1.2500 support level and is heading lower...',
      type: 'trading_insight',
      sentiment: 'short',
      tags: ['GBP/USD', 'Support', 'Short Trade'],
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      readTime: 4
    },
    {
      id: 3,
      title: 'USD/JPY: Risk-On Sentiment Supports Higher Moves',
      description: 'Risk appetite strengthens as USD/JPY rallies to new highs.',
      content: 'Global risk sentiment has improved, supporting USD strength...',
      type: 'market_analysis',
      sentiment: 'long',
      tags: ['USD/JPY', 'Risk-On', 'Bullish'],
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      readTime: 6
    },
    {
      id: 4,
      title: 'AUD/USD Tests Major Support',
      description: 'Australian Dollar under pressure as global economic concerns mount.',
      content: 'AUD/USD is testing the 0.6750 support level amid risk-off sentiment...',
      type: 'trading_insight',
      sentiment: 'short',
      tags: ['AUD/USD', 'Economic Data', 'Support'],
      timestamp: new Date(Date.now() - 259200000).toISOString(),
      readTime: 5
    },
    {
      id: 5,
      title: 'NZD/USD Consolidation Pattern Forming',
      description: 'New Zealand Dollar consolidates before the next major move.',
      content: 'NZD/USD is forming a triangle pattern with breakout expected soon...',
      type: 'technical_analysis',
      sentiment: 'neutral',
      tags: ['NZD/USD', 'Consolidation', 'Breakout'],
      timestamp: new Date(Date.now() - 345600000).toISOString(),
      readTime: 4
    },
    {
      id: 6,
      title: 'Canadian Dollar: Economic Calendar Preview',
      description: 'Key economic events coming for USD/CAD this week.',
      content: 'Several important economic indicators are scheduled for release this week...',
      type: 'forex_news',
      sentiment: 'neutral',
      tags: ['USD/CAD', 'Economic Calendar', 'News'],
      timestamp: new Date(Date.now() - 432000000).toISOString(),
      readTime: 3
    }
  ]

  const featuredArticle = articles[0]
  const gridArticles = articles.slice(1, 7)

  return (
    <div>
      <SEO 
        title="Forex ProTips - Daily Trading Analysis & Market News"
        description="Stay informed with professional forex trading analysis, daily market news, and expert trading insights. Join thousands of traders."
        canonical="https://forexprotips.com"
        keywords="forex trading, forex news, trading analysis, EUR/USD, GBP/USD, market insights"
      />

      <div className="bg-slate-950">
        {/* Hero Section with AdSense */}
        <section className="container-responsive py-12">
          <div className="mb-8">
            <AdSensePlaceholder position="header" />
          </div>

          {/* Hero Content */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Forex Trading Insights & <span className="bg-gradient-to-r from-forex-long to-forex-short bg-clip-text text-transparent">Market Analysis</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-8">
              Get daily professional forex news, technical analysis, and trading tips from experienced traders. Stay ahead of market movements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">Get Daily Updates</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>
        </section>

        {/* Market Sentiment Sidebar Preview */}
        <section className="container-responsive mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              {/* Featured Article */}
              {featuredArticle && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-white mb-6">Featured Analysis</h2>
                  <ArticleCard article={featuredArticle} featured={true} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Pairs */}
              <div className="card p-6">
                <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-forex-long rounded-full animate-pulse"></span>
                  Trending Pairs
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                    <span className="font-semibold text-white">EUR/USD</span>
                    <span className="badge-long">+1.2%</span>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                    <span className="font-semibold text-white">GBP/USD</span>
                    <span className="badge-short">-0.8%</span>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700">
                    <span className="font-semibold text-white">USD/JPY</span>
                    <span className="badge-long">+0.5%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">AUD/USD</span>
                    <span className="badge-short">-1.5%</span>
                  </div>
                </div>
              </div>

              {/* AdSense Sidebar */}
              <AdSensePlaceholder position="sidebar" />

              {/* Market Sentiment */}
              <div className="card p-6">
                <h3 className="font-bold text-white mb-4">Market Sentiment</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Long Bias</span>
                      <span className="text-sm font-semibold text-forex-long">65%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-forex-long rounded-full h-2" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-slate-400">Short Bias</span>
                      <span className="text-sm font-semibold text-forex-short">35%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div className="bg-forex-short rounded-full h-2" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="container-responsive mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">Latest Articles</h2>
            <a href="#all" className="text-forex-long hover:text-green-400 font-medium">
              View All →
            </a>
          </div>

          <div className="article-grid mb-12">
            {gridArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* AdSense Inline */}
          <div className="mb-16">
            <AdSensePlaceholder position="inline" className="w-full" />
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="container-responsive mb-16">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-xl p-8 md:p-12">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Stay Updated with Daily Forex Analysis
              </h3>
              <p className="text-slate-300 mb-6">
                Get professional trading insights, market analysis, and trading tips delivered to your inbox daily.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-forex-long transition-colors"
                />
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-slate-500 mt-4">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
