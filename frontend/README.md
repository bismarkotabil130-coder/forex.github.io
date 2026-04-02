# Forex ProTips - Frontend

Professional, SEO-optimized React/Vite frontend for Forex trading news and analysis.

## Features

✅ **Modern Design**: Financial dark mode with vibrant accents (green for long, red for short)
✅ **SEO Optimized**: React Helmet for dynamic meta tags, semantic HTML structure
✅ **AdSense Ready**: Pre-configured responsive ad placeholders
✅ **Fast Performance**: Vite + Tailwind CSS, optimized for Core Web Vitals
✅ **Backend Integration**: Service layer for connecting to Node.js backend
✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
✅ **Magazine Layout**: Featured articles, trending pairs, market sentiment sidebar

## Tech Stack

- **React 18** - UI library
- **Vite 5** - Fast build tool & dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Helmet Async** - SEO meta tag management
- **Axios** - HTTP client for API calls

## Setup

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Create environment file**
```bash
cp .env.example .env.local
```

3. **Configure environment variables** in `.env.local`:
```env
VITE_API_URL=http://localhost:3000
VITE_ADSENSE_CLIENT_ID=ca-pub-your-id-here
```

### Development

**Start dev server**
```bash
npm run dev
```

Your frontend will be available at `http://localhost:5173`

**Make sure your backend is running** on `http://localhost:3000`

### Building for Production

**Build the project**
```bash
npm run build
```

**Preview production build**
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx       # Navigation header
│   │   │   └── Footer.jsx       # Site footer
│   │   └── Common/
│   │       ├── ArticleCard.jsx  # Article preview card
│   │       ├── AdSensePlaceholder.jsx  # Ad container
│   │       └── SEO.jsx          # SEO meta tag component
│   ├── pages/
│   │   ├── HomePage.jsx         # Homepage with article grid
│   │   ├── ArticlePage.jsx      # Individual article page
│   │   └── NotFoundPage.jsx     # 404 page
│   ├── services/
│   │   └── api.js              # Backend API service layer
│   ├── main.jsx                # React entry point
│   ├── index.css               # Global styles
│   └── App.jsx                 # Main app component
├── index.html                  # HTML template
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS config
├── postcss.config.js          # PostCSS config
└── package.json               # Dependencies

```

## Backend API Integration

The frontend expects the following API endpoints:

### GET /api/articles
Returns list of all articles

### GET /api/articles/:id
Returns single article by ID

### GET /api/articles/featured?limit=5
Returns featured articles

### GET /articles/history
Returns all published articles from history

Example article format:
```json
{
  "id": 1,
  "title": "EUR/USD Breaks Resistance",
  "description": "Analysis of...",
  "content": "Full article content...",
  "type": "forex_news",
  "sentiment": "long",
  "tags": ["EUR/USD", "Technical Analysis"],
  "timestamp": "2024-01-15T10:30:00Z",
  "readTime": 5,
  "author": "John Smith"
}
```

## SEO Configuration

### Dynamic Meta Tags
Each page uses React Helmet for:
- Dynamic title tags
- Meta descriptions
- Open Graph tags (social media)
- Twitter card data
- Canonical URLs
- JSON-LD structured data

### Example
```jsx
<SEO 
  title="Page Title"
  description="Page description"
  canonical="https://forexprotips.com/page"
  keywords="keyword1, keyword2"
/>
```

## AdSense Integration

### Adding Google AdSense

1. **Update HTML AdSense script** in `index.html`:
   - Replace `ca-pub-xxxxxxxxxxxxxxxx` with your AdSense ID

2. **AdSense Placeholder Components**:
   - Use `<AdSensePlaceholder position="header" />` for header ads
   - Use `<AdSensePlaceholder position="sidebar" />` for sidebar ads (300x600)
   - Use `<AdSensePlaceholder position="inline" />` for inline ads (300x250)

3. **Replace placeholders** with actual AdSense ad code when ready

### Ad Sizes
- Header: 728x90 (leaderboard) or 320x50 (mobile)
- Sidebar: 300x600 (half-page) or 300x250 (medium rectangle)
- Inline: 300x250 (medium rectangle)

## Performance Optimization

✅ **Code Splitting**: Automated by Vite for vendor chunks
✅ **Lazy Loading**: Images and components
✅ **CSS Minification**: Tailwind purges unused styles
✅ **Tree Shaking**: Unused code removed in production
✅ **Core Web Vitals**: Optimized for LCP, FID, CLS

## Tailwind CSS Customization

Colors configured in `tailwind.config.js`:
- `slate-950` - Main dark background (#0f172a)
- `forex-long` - Green accent (#10b981)
- `forex-short` - Red accent (#ef4444)
- `forex-neutral` - Amber accent (#f59e0b)

Fonts:
- `font-sans` - Inter, Roboto (highly readable)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure code is formatted
4. Submit a PR

## License

MIT License - See LICENSE file

## Support

For issues or questions:
- Check backend is running on port 3000
- Verify API endpoints are correct
- Check browser console for errors
- Review `.env.local` configuration
