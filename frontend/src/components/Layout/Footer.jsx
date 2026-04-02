import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container-responsive py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <h3 className="font-bold text-lg text-white mb-4">Forex ProTips</h3>
            <p className="text-slate-400 text-sm">
              Professional Forex news, analysis, and trading insights for successful traders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><a href="#news" className="hover:text-white transition-colors">Forex News</a></li>
              <li><a href="#analysis" className="hover:text-white transition-colors">Analysis</a></li>
              <li><a href="#tips" className="hover:text-white transition-colors">Trading Tips</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#twitter" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-forex-long transition-colors">
                <span className="text-sm font-bold">𝕏</span>
              </a>
              <a href="#telegram" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-forex-long transition-colors">
                <span className="text-sm">📱</span>
              </a>
              <a href="#newsletter" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-forex-long transition-colors">
                <span className="text-sm">✉️</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-400">
          <p>&copy; {currentYear} Forex ProTips. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built with React, Vite & Tailwind CSS</p>
        </div>
      </div>

      {/* AdSense Placeholder - Footer Ad */}
      <div className="bg-slate-950 border-t border-slate-800 py-6">
        <div className="container-responsive">
          <div className="adsense-placeholder h-24 md:h-20">
            <div className="text-center">
              <p className="text-xs text-slate-500">Ad Space - Responsive Footer Banner</p>
              <p className="text-xs text-slate-600 mt-1">728x90 or 320x50</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
