/**
 * AdSense Placeholder Component
 * Replace with actual AdSense ad code when ready
 */
export default function AdSensePlaceholder({ position = 'sidebar', className = '' }) {
  const sizeConfigs = {
    header: 'h-24 md:h-20',      // 728x90 or 320x50
    sidebar: 'h-60',              // 300x600
    inline: 'h-40',               // 300x250
    footer: 'h-24 md:h-20'        // 728x90 or 320x50
  }

  return (
    <div className={`adsense-placeholder ${sizeConfigs[position]} ${className}`}>
      <div className="flex flex-col items-center justify-center h-full">
        <svg className="w-8 h-8 text-slate-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-xs text-slate-500">Advertisement Space</p>
        <p className="text-xs text-slate-600 mt-1">{position.charAt(0).toUpperCase() + position.slice(1)} Ad</p>
      </div>
    </div>
  )
}
