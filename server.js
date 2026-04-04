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
// UNIFIED POST STORAGE (posts.json)
// ============================================

const POSTS_FILE = path.join(__dirname, 'posts.json');

function initializePostsFile() {
  if (!fs.existsSync(POSTS_FILE)) {
    fs.writeFileSync(POSTS_FILE, JSON.stringify([], null, 2));
    console.log('✅ Created posts.json');
  }
}

function readAllPosts() {
  try {
    if (!fs.existsSync(POSTS_FILE)) {
      initializePostsFile();
    }
    const data = fs.readFileSync(POSTS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading posts:', error);
    return [];
  }
}

function writeAllPosts(posts) {
  try {
    fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing posts:', error);
    return false;
  }
}

function addNewPost(postData) {
  const posts = readAllPosts();
  const newPost = {
    id: Date.now().toString(),
    title: postData.title,
    content: postData.content,
    tags: Array.isArray(postData.tags) ? postData.tags : (postData.tags ? postData.tags.split(',').map(t => t.trim()) : []),
    marketCategory: postData.marketCategory || 'unknown', // 'Forex' or 'Crypto'
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  posts.unshift(newPost); // Add to beginning (newest first)
  writeAllPosts(posts);
  return newPost;
}

function deletePostById(postId) {
  let posts = readAllPosts();
  const initialLength = posts.length;
  posts = posts.filter(post => post.id !== postId);
  
  if (posts.length < initialLength) {
    writeAllPosts(posts);
    return true;
  }
  return false;
}

// Keep old structure functions for backwards compatibility
const POST_FILES = {
  crypto_news: path.join(__dirname, 'crypto_news.json'),
  crypto_insight: path.join(__dirname, 'crypto_insight.json'),
  forex_news: path.join(__dirname, 'forex_news.json'),
  forex_insight: path.join(__dirname, 'forex_insight.json')
};

function initializePostFiles() {
  Object.entries(POST_FILES).forEach(([type, filePath]) => {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      console.log(`✅ Created ${type}.json`);
    }
  });
}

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

function addPost(postType, postData) {
  const posts = readPosts(postType);
  const newPost = {
    id: Date.now(),
    ...postData,
    savedAt: new Date().toISOString()
  };
  
  posts.unshift(newPost);
  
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

// ============================================
// UNIFIED API ROUTES FOR POSTS
// ============================================

// POST: Add new post to unified posts.json
app.post('/api/posts', (req, res) => {
  const { title, content, tags, marketCategory } = req.body;

  // Validation
  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Title is required'
    });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Content is required'
    });
  }

  if (!marketCategory || !['Forex', 'Crypto'].includes(marketCategory)) {
    return res.status(400).json({
      success: false,
      error: 'Market Category must be "Forex" or "Crypto"'
    });
  }

  try {
    const postData = {
      title: title.trim(),
      content: content.trim(),
      tags: tags || [],
      marketCategory
    };

    const savedPost = addNewPost(postData);

    console.log(`📝 [${new Date().toLocaleTimeString()}] New post published (${marketCategory}):`, savedPost.title);

    res.json({
      success: true,
      message: 'Post published successfully',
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

// GET: Retrieve all posts
app.get('/api/posts', (req, res) => {
  try {
    const posts = readAllPosts();
    res.json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    console.error('Error retrieving posts:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve posts',
      details: error.message
    });
  }
});

// DELETE: Remove a post by ID
app.delete('/api/posts/:id', (req, res) => {
  const { id } = req.params;

  try {
    const deleted = deletePostById(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: `Post with ID ${id} not found`
      });
    }

    const remainingPosts = readAllPosts();
    console.log(`🗑️ [${new Date().toLocaleTimeString()}] Post ${id} deleted`);

    res.json({
      success: true,
      message: 'Post deleted successfully',
      remainingCount: remainingPosts.length
    });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete post',
      details: error.message
    });
  }
});

// GET: Retrieve posts filtered by market category
app.get('/api/posts/market/:category', (req, res) => {
  try {
    const category = req.params.category; // 'Forex' or 'Crypto'
    const posts = readAllPosts().filter(post => post.marketCategory === category);

    res.json({
      success: true,
      category,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    console.error('Error retrieving posts by category:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve posts'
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
initializePostsFile();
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
