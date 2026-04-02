import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800">
      <nav className="container-responsive py-4 flex items-center justify-between">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-forex-long to-forex-short rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">FP</span>
          </div>
          <span className="font-bold text-lg text-white group-hover:text-forex-long transition-colors">
            Forex ProTips
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-slate-300 hover:text-white transition-colors font-medium">
            Home
          </Link>
          <a href="#news" className="text-slate-300 hover:text-white transition-colors font-medium">
            Forex News
          </a>
          <a href="#analysis" className="text-slate-300 hover:text-white transition-colors font-medium">
            Analysis
          </a>
          <a href="#tips" className="text-slate-300 hover:text-white transition-colors font-medium">
            Trading Tips
          </a>
          <button className="btn-primary">Subscribe</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="container-responsive py-4 space-y-4">
            <Link to="/" className="block text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <a href="#news" className="block text-slate-300 hover:text-white transition-colors">
              Forex News
            </a>
            <a href="#analysis" className="block text-slate-300 hover:text-white transition-colors">
              Analysis
            </a>
            <a href="#tips" className="block text-slate-300 hover:text-white transition-colors">
              Trading Tips
            </a>
            <button className="w-full btn-primary">Subscribe</button>
          </div>
        </div>
      )}
    </header>
  )
}
