import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HISTORY_FILE = path.join(__dirname, 'history.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Initialize history file if it doesn't exist
function initializeHistoryFile() {
  if (!fs.existsSync(HISTORY_FILE)) {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify([], null, 2));
    console.log('✅ Created history.json');
  }
}

// Read history from file
function readHistory() {
  try {
    const data = fs.readFileSync(HISTORY_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading history:', error);
    return [];
  }
}

// Write history to file
function writeHistory(history) {
  try {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
  } catch (error) {
    console.error('Error writing history:', error);
  }
}

// ============================================
// POST STORAGE FUNCTIONS (for publishing)
// ============================================

const POST_FILES = {
  crypto_news: path.join(__dirname, 'crypto_news.json'),
  crypto_insight: path.join(__dirname, 'crypto_insight.json'),
  forex_news: path.join(__dirname, 'forex_news.json'),
  forex_insight: path.join(__dirname, 'forex_insight.json')
};

// Initialize all post files if they don't exist
function initializePostFiles() {
  Object.entries(POST_FILES).forEach(([type, filePath]) => {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      console.log(`✅ Created ${type}.json`);
    }
  });
}

// Read posts from file
function readPosts(postType) {
  const filePath = POST_FILES[postType];
  if (!filePath) return [];
  
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading posts from ${postType}:`, error);
    return [];
  }
}

// Write posts to file
function writePosts(postType, posts) {
  const filePath = POST_FILES[postType];
  if (!filePath) return false;
  
  try {
    fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing posts to ${postType}:`, error);
    return false;
  }
}

// Add a new post to the appropriate file
function addPost(postType, postData) {
  const posts = readPosts(postType);
  const newPost = {
    id: Date.now(),
    ...postData,
    savedAt: new Date().toISOString()
  };
  
  posts.unshift(newPost); // Add to beginning
  
  // Keep only last 100 posts
  if (posts.length > 100) {
    posts = posts.slice(0, 100);
  }
  
  writePosts(postType, posts);
  return newPost;
}

// ============================================
// API Routes
// ============================================

// GET: Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// GET: Retrieve all forex updates
app.get('/api/history', (req, res) => {
  const history = readHistory();
  res.json({
    success: true,
    count: history.length,
    data: history
  });
});

// POST: Add new forex update
app.post('/update-forex', (req, res) => {
  const { pair, currentPrice, marketSignal, pips, priceChange, resistance, support } = req.body;

  // Validate request
  if (!pair || currentPrice === undefined || !marketSignal) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: pair, currentPrice, marketSignal'
    });
  }

  // Create new entry with timestamp
  const forexUpdate = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    pair,
    currentPrice: parseFloat(currentPrice),
    marketSignal,
    pips: pips || 0,
    priceChange: priceChange || 0,
    resistance: resistance || 0,
    support: support || 0
  };

  // Read existing history
  let history = readHistory();

  // Add new entry (keep latest 100 entries)
  history.unshift(forexUpdate);
  if (history.length > 100) {
    history = history.slice(0, 100);
  }

  // Write updated history
  writeHistory(history);

  console.log(`📊 [${new Date().toLocaleTimeString()}] New forex update:`, forexUpdate);

  res.json({
    success: true,
    message: 'Forex update recorded successfully',
    data: forexUpdate
  });
});

// POST: Add new post (Crypto News, Crypto Insight, Forex News, Forex Insight)
app.post('/api/posts', (req, res) => {
  const { type, title, content, tags, marketType, pair } = req.body;

  // Validate post type
  const validTypes = ['crypto_news', 'crypto_insight', 'forex_news', 'forex_insight'];
  if (!validTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      error: `Invalid post type. Allowed types: ${validTypes.join(', ')}`
    });
  }

  // Validate required fields
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: title, content'
    });
  }

  try {
    // Create post data
    const postData = {
      title,
      content,
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []),
      marketType: marketType || 'unknown',
      pair: pair || 'unknown',
      timestamp: new Date().toISOString()
    };

    // Add post to appropriate file
    const savedPost = addPost(type, postData);

    console.log(`📝 [${new Date().toLocaleTimeString()}] New ${type} posted:`, savedPost);

    res.json({
      success: true,
      message: `Post saved to ${type}.json`,
      data: savedPost
    });
  } catch (error) {
    console.error('Error saving post:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save post',
      details: error.message
    });
  }
});

// GET: Retrieve all posts by type
app.get('/api/posts/:type', (req, res) => {
  const type = req.params.type;
  const validTypes = ['crypto_news', 'crypto_insight', 'forex_news', 'forex_insight'];

  if (!validTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      error: `Invalid post type. Allowed types: ${validTypes.join(', ')}`
    });
  }

  try {
    const posts = readPosts(type);
    res.json({
      success: true,
      type: type,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve posts'
    });
  }
});

// GET: Retrieve all posts (combined from all files)
app.get('/api/posts', (req, res) => {
  try {
    const allPosts = [];
    const types = ['crypto_news', 'crypto_insight', 'forex_news', 'forex_insight'];
    
    types.forEach(type => {
      const posts = readPosts(type);
      allPosts.push(...posts);
    });

    // Sort by timestamp (newest first)
    allPosts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json({
      success: true,
      count: allPosts.length,
      data: allPosts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve all posts'
    });
  }
});

// GET: Get latest update for specific pair
app.get('/api/pair/:pair', (req, res) => {
  const pair = req.params.pair.toUpperCase();
  const history = readHistory();
  const latest = history.find(entry => entry.pair.toUpperCase() === pair);

  if (!latest) {
    return res.status(404).json({
      success: false,
      error: `No data found for pair: ${pair}`
    });
  }

  res.json({
    success: true,
    data: latest
  });
});

// GET: Get statistics
app.get('/api/statistics', (req, res) => {
  const history = readHistory();
  const pairs = [...new Set(history.map(h => h.pair))];
  
  const statistics = {
    totalUpdates: history.length,
    uniquePairs: pairs.length,
    pairs: pairs,
    lastUpdate: history.length > 0 ? history[0].timestamp : null,
    buySignals: history.filter(h => h.marketSignal === 'BUY').length,
    sellSignals: history.filter(h => h.marketSignal === 'SELL').length,
    latest: history.slice(0, 5)
  };

  res.json({
    success: true,
    data: statistics
  });
});

// DELETE: Clear history (for development)
app.delete('/api/history/clear', (req, res) => {
  writeHistory([]);
  console.log('🗑️ History cleared');
  res.json({
    success: true,
    message: 'History cleared successfully'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// ============================================
// FRONTEND API ENDPOINTS (Articles/Content)
// ============================================

/**
 * Helper function to format posts as articles for frontend
 */
function formatAsArticle(post) {
  return {
    id: post.id,
    title: post.title,
    description: post.content?.substring(0, 150) || '',
    content: post.content || '',
    type: post.type || 'article',
    sentiment: determineSentiment(post.pair, post.type),
    tags: Array.isArray(post.tags) ? post.tags : [],
    timestamp: post.timestamp || new Date().toISOString(),
    readTime: Math.ceil((post.content?.length || 0) / 1000 * 2) || 5,
    author: 'Forex ProTips Team'
  };
}

/**
 * Determine sentiment based on type or pair
 */
function determineSentiment(pair, type) {
  if (type?.includes('short')) return 'short';
  if (type?.includes('news')) return 'neutral';
  return 'long'; // Default
}

// GET: Get all articles (combined and formatted for frontend)
app.get('/api/articles', (req, res) => {
  try {
    const allPosts = [];
    const types = ['forex_news', 'forex_insight', 'crypto_news', 'crypto_insight'];
    
    types.forEach(type => {
      const posts = readPosts(type);
      allPosts.push(...posts.map(p => ({ ...p, type })));
    });

    // Also add from history
    const history = readHistory();
    allPosts.push(...history);

    // Sort by timestamp (newest first)
    allPosts.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));

    // Format as articles
    const articles = allPosts.slice(0, 50).map(formatAsArticle);

    res.json({
      success: true,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve articles'
    });
  }
});

// GET: Get single article by ID
app.get('/api/articles/:id', (req, res) => {
  try {
    const articleId = parseInt(req.params.id);
    const allPosts = [];
    const types = ['forex_news', 'forex_insight', 'crypto_news', 'crypto_insight'];
    
    types.forEach(type => {
      const posts = readPosts(type);
      allPosts.push(...posts.map(p => ({ ...p, type })));
    });

    const history = readHistory();
    allPosts.push(...history);

    const post = allPosts.find(p => p.id === articleId);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }

    const article = formatAsArticle(post);

    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    console.error('Error fetching article:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve article'
    });
  }
});

// GET: Get featured articles
app.get('/api/articles/featured', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const allPosts = [];
    const types = ['forex_news', 'forex_insight', 'crypto_news', 'crypto_insight'];
    
    types.forEach(type => {
      const posts = readPosts(type);
      allPosts.push(...posts.map(p => ({ ...p, type })));
    });

    const history = readHistory();
    allPosts.push(...history);

    // Sort by timestamp and get featured ones
    allPosts.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));

    const featured = allPosts.slice(0, limit).map(formatAsArticle);

    res.json({
      success: true,
      count: featured.length,
      data: featured
    });
  } catch (error) {
    console.error('Error fetching featured articles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve featured articles'
    });
  }
});

// GET: Get articles by type
app.get('/api/articles/type/:type', (req, res) => {
  try {
    const type = req.params.type;
    const posts = readPosts(type) || [];

    const articles = posts.map(formatAsArticle);

    res.json({
      success: true,
      type: type,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    console.error('Error fetching articles by type:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve articles'
    });
  }
});

// ============================================
// Server Startup
// ============================================

initializeHistoryFile();
initializePostFiles();

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════╗
║     🚀 FOREX DASHBOARD SERVER STARTED              ║
╠════════════════════════════════════════════════════╣
║  📍 Server: http://localhost:${PORT}                  ║
║  💾 Data File: history.json                        ║
║  📊 Dashboard: http://localhost:${PORT}             ║
║  🔌 API Health: http://localhost:${PORT}/api/health ║
╚════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n✋ Server shutting down...');
  process.exit(0);
});
