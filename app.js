// ============================================
// FOREX DASHBOARD - MAIN APPLICATION
// ============================================

// Configuration
const API_BASE = 'http://localhost:3000';
const REFRESH_INTERVAL = 30000; // 30 seconds
let refreshTimer = null;
let posts = []; // Store published posts

// ============================================
// PUBLISHING SUITE FUNCTIONS
// ============================================

/**
 * Publish a new post
 * @param {string} contentType - Type of content (crypto_news, forex_news, trading_insight)
 * @param {string} title - Post title
 * @param {string} content - Post content
 * @param {string} tags - Comma-separated tags
 */
function publishPost(contentType, title, content, tags) {
    const post = {
        id: Date.now(),
        type: contentType,
        title: title,
        content: content,
        tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        timestamp: new Date().toISOString(),
        likes: 0
    };

    posts.unshift(post); // Add to beginning

    // Keep only last 50 posts
    if (posts.length > 50) {
        posts = posts.slice(0, 50);
    }

    return post;
}

/**
 * Format post timestamp
 * @param {string} timestamp - ISO timestamp
 * @returns {string} - Formatted time string
 */
function formatPostTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
}

/**
 * Delete a post from the server
 * @param {string} postId - Post ID
 */
function deletePost(postId) {
    if (!confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
        return;
    }

    // Make DELETE request
    fetch(`${API_BASE}/api/posts/${postId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success message
            showPublishMessage(`✅ Post deleted successfully`, 'success');
            console.log(`🗑️ Post ${postId} deleted`);
            
            // Refresh the display
            loadPublishedPosts();
            
            // Auto-clear message
            setTimeout(() => {
                publishMessage.classList.add('hidden');
            }, 3000);
        } else {
            showPublishMessage(`❌ Error: ${data.error}`, 'error');
            console.error('Delete failed:', data.error);
        }
    })
    .catch(error => {
        showPublishMessage('❌ Failed to delete post', 'error');
        console.error('Delete error:', error);
    });
}

/**
 * Load published posts from backend
 */
function loadPublishedPosts() {
    fetch(`${API_BASE}/api/posts`)
    .then(response => response.json())
    .then(data => {
        if (data.success && Array.isArray(data.data)) {
            posts = data.data;
            displayNewsFeed();
        } else {
            console.warn('Failed to load posts:', data);
            displayNewsFeed(); // Display empty state
        }
    })
    .catch(error => {
        console.error('Error loading posts:', error);
        displayNewsFeed(); // Display empty state
    });
}

/**
 * Display posts in news feed
 */
function displayNewsFeed() {
    const feedContainer = document.getElementById('newsFeed');
    
    if (!posts || posts.length === 0) {
        feedContainer.innerHTML = '<div class="no-data">No posts yet. Start publishing!</div>';
        return;
    }

    const feedHTML = posts.map(post => {
        const categoryLabel = post.marketCategory === 'Crypto' ? '🔵 Crypto' : '💱 Forex';
        const timeAgo = formatPostTime(post.createdAt);
        const tagsHTML = post.tags && post.tags.length > 0 
            ? post.tags.map(tag => `<span class="news-tag">#${tag}</span>`).join('') 
            : '';

        return `
            <div class="news-card" data-post-id="${post.id}">
                <div class="news-header">
                    <div class="news-header-left">
                        <span class="news-type">${categoryLabel}</span>
                        <span class="news-time">${timeAgo}</span>
                    </div>
                    <button class="btn-delete-post" data-post-id="${post.id}" title="Delete post">🗑️</button>
                </div>
                <div class="news-title">${post.title}</div>
                <div class="news-content">${post.content}</div>
                ${tagsHTML ? `<div class="news-tags">${tagsHTML}</div>` : ''}
            </div>
        `;
    }).join('');

    feedContainer.innerHTML = feedHTML;
    
    // Attach delete button click handlers
    document.querySelectorAll('.btn-delete-post').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const postId = btn.getAttribute('data-post-id');
            deletePost(postId);
        });
    });
}

// ============================================
// MARKET PRICE FUNCTIONS
// ============================================

/**
 * Update crypto market prices
 */
function updateCryptoPrices() {
    // Simulated BTC price
    const btcPrice = 68023.22;
    const btcChange = 2.15;
    const btcHigh = 69000;

    document.getElementById('btc-price').textContent = `$${btcPrice.toLocaleString()}`;
    document.getElementById('btc-change').textContent = `${btcChange > 0 ? '+' : ''}${btcChange}%`;
    document.getElementById('btc-change').className = `market-change ${btcChange > 0 ? 'positive' : 'negative'}`;
    document.getElementById('btc-high').textContent = `$${btcHigh.toLocaleString()}`;

    // Simulated ETH price
    const ethPrice = 2100.83;
    const ethChange = 1.85;
    const ethHigh = 2150;

    document.getElementById('eth-price').textContent = `$${ethPrice.toLocaleString()}`;
    document.getElementById('eth-change').textContent = `${ethChange > 0 ? '+' : ''}${ethChange}%`;
    document.getElementById('eth-change').className = `market-change ${ethChange > 0 ? 'positive' : 'negative'}`;
    document.getElementById('eth-high').textContent = `$${ethHigh.toLocaleString()}`;
}

/**
 * Update forex market prices
 */
function updateForexPrices() {
    // Simulated EUR/USD price
    const eurPrice = 1.0850;
    const eurChange = 0.23;
    
    document.getElementById('eur-price').textContent = eurPrice.toFixed(4);
    document.getElementById('eur-change').textContent = `${eurChange > 0 ? '+' : ''}${eurChange}%`;
    document.getElementById('eur-change').className = `market-change ${eurChange > 0 ? 'positive' : 'negative'}`;
    document.getElementById('eur-bid').textContent = `${(eurPrice - 0.0001).toFixed(4)} / ${(eurPrice + 0.0001).toFixed(4)}`;

    // Simulated GBP/USD price
    const gbpPrice = 1.2750;
    const gbpChange = -0.12;
    
    document.getElementById('gbp-price').textContent = gbpPrice.toFixed(4);
    document.getElementById('gbp-change').textContent = `${gbpChange > 0 ? '+' : ''}${gbpChange}%`;
    document.getElementById('gbp-change').className = `market-change ${gbpChange > 0 ? 'positive' : 'negative'}`;
    document.getElementById('gbp-bid').textContent = `${(gbpPrice - 0.0001).toFixed(4)} / ${(gbpPrice + 0.0001).toFixed(4)}`;
}

// ============================================
// CORE FOREX CALCULATIONS
// ============================================

/**
 * Calculate pip value for a given price move
 * 1 pip = 0.0001 for most pairs
 * @param {number} price1 - Initial price
 * @param {number} price2 - Final price
 * @returns {number} - Pips moved
 */
function calculatePips(price1, price2) {
    const pipValue = 0.0001;
    return Math.round((price2 - price1) / pipValue);
}

/**
 * Calculate price change percentage
 * @param {number} oldPrice - Initial price
 * @param {number} newPrice - New price
 * @returns {number} - Percentage change (2 decimals)
 */
function calculatePriceChange(oldPrice, newPrice) {
    return parseFloat(((newPrice - oldPrice) / oldPrice * 100).toFixed(2));
}

/**
 * Fair Value Gap (FVG) Detection
 * Identifies gaps in price movement
 * @param {number} high1 - Previous candle high
 * @param {number} low1 - Previous candle low
 * @param {number} high2 - Current candle high
 * @param {number} low2 - Current candle low
 * @returns {object} - FVG data with direction
 */
function detectFVG(high1, low1, high2, low2) {
    const bullishFVG = low2 > high1; // Gap up
    const bearishFVG = high2 < low1; // Gap down
    
    return {
        detected: bullishFVG || bearishFVG,
        type: bullishFVG ? 'BULLISH' : bearishFVG ? 'BEARISH' : 'NONE',
        gapSize: bullishFVG ? low2 - high1 : bearishFVG ? low1 - high2 : 0
    };
}

/**
 * Support and Resistance Detection
 * @param {number} currentPrice - Current market price
 * @param {number} support - Support level
 * @param {number} resistance - Resistance level
 * @returns {object} - Signal based on proximity
 */
function detectSupportResistance(currentPrice, support, resistance) {
    const proximityPercent = 0.02; // 2% proximity
    const supportRange = support * proximityPercent;
    const resistanceRange = resistance * proximityPercent;
    
    if (Math.abs(currentPrice - support) < supportRange) {
        return { level: 'SUPPORT', action: 'BUY' };
    }
    if (Math.abs(currentPrice - resistance) < resistanceRange) {
        return { level: 'RESISTANCE', action: 'SELL' };
    }
    
    return { level: 'NEUTRAL', action: 'HOLD' };
}

/**
 * Volatility Index Calculation (simplified ATR-like)
 * @param {array} prices - Array of recent prices
 * @returns {number} - Volatility percentage
 */
function calculateVolatility(prices) {
    if (prices.length < 2) return 0;
    
    const returns = [];
    for (let i = 1; i < prices.length; i++) {
        returns.push((prices[i] - prices[i-1]) / prices[i-1]);
    }
    
    const mean = returns.reduce((a, b) => a + b) / returns.length;
    const variance = returns.reduce((a, b) => a + Math.pow(b - mean, 2)) / returns.length;
    const stdDev = Math.sqrt(variance);
    
    return parseFloat((stdDev * 100).toFixed(2));
}

/**
 * Market Signal Generation
 * @param {object} data - Market data
 * @returns {string} - BUY, SELL, or HOLD
 */
function generateSignal(data) {
    const { currentPrice, support, resistance, priceChange } = data;
    
    // If price near support and moving up = BUY
    if (currentPrice <= support * 1.02 && priceChange > 0) {
        return 'BUY';
    }
    
    // If price near resistance and moving down = SELL
    if (currentPrice >= resistance * 0.98 && priceChange < 0) {
        return 'SELL';
    }
    
    // Default
    return 'HOLD';
}

// ============================================
// MARKET CARD SELECTION STATE
// ============================================

let selectedMarketCard = null; // Track selected card
let selectedMarketType = null; // 'crypto' or 'forex'
let selectedPairName = null; // e.g., 'BTC/USD'

/**
 * Update content type dropdown based on selected market card
 * @param {string} marketType - 'crypto' or 'forex'
 * @param {string} pairName - Currency pair name (e.g., 'BTC/USD')
 */
function updateContentTypeDropdown(marketType, pairName) {
    selectedMarketType = marketType;
    selectedPairName = pairName;
    
    const dropdown = document.getElementById('contentType');
    const pairInfo = document.getElementById('selectedPairInfo');
    
    // Update pair info display
    if (pairInfo) {
        const marketLabel = marketType === 'crypto' ? '🔵 Crypto' : '💱 Forex';
        pairInfo.textContent = `📍 Selected: ${pairName} (${marketLabel})`;
    }
    
    // Update dropdown to show market category
    dropdown.innerHTML = `<option value="${marketType}">${marketType.toUpperCase()}</option>`;
    dropdown.value = marketType;
    dropdown.disabled = false;
    
    console.log(`✅ Market selected: ${pairName} (${marketType.toUpperCase()})`);
}

/**
 * Attach click event listeners to all market cards
 */
function attachMarketCardListeners() {
    // Crypto cards
    const cryptoCards = document.querySelectorAll('.crypto-card');
    cryptoCards.forEach(card => {
        card.addEventListener('click', function() {
            handleMarketCardClick(this, 'crypto');
        });
    });
    
    // Forex cards
    const forexCards = document.querySelectorAll('.forex-card');
    forexCards.forEach(card => {
        card.addEventListener('click', function() {
            handleMarketCardClick(this, 'forex');
        });
    });
}

/**
 * Handle market card click event
 * @param {HTMLElement} card - The clicked card element
 * @param {string} marketType - 'crypto' or 'forex'
 */
function handleMarketCardClick(card, marketType) {
    // Remove active-selection from all cards
    document.querySelectorAll('.market-card').forEach(c => {
        c.classList.remove('active-selection');
    });
    
    // Add active-selection to clicked card
    card.classList.add('active-selection');
    selectedMarketCard = card;
    
    // Get pair name from the card
    const pairElement = card.querySelector('.market-pair');
    const pairName = pairElement ? pairElement.textContent : 'Unknown';
    
    // Update dropdown
    updateContentTypeDropdown(marketType, pairName);
}

// ============================================
// DOM ELEMENTS
// ============================================

const form = document.getElementById('forexForm');
const formMessage = document.getElementById('formMessage');
const historyContainer = document.getElementById('historyContainer');
const analyticsContainer = document.getElementById('analyticsContainer');
const refreshBtn = document.getElementById('refreshBtn');

// Publishing Suite Elements
const publishForm = document.getElementById('publishForm');
const publishMessage = document.getElementById('publishMessage');
const newsFeed = document.getElementById('newsFeed');

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Forex Dashboard initialized');
    setupEventListeners();
    loadInitialData();
    updateCryptoPrices();
    updateForexPrices();
    loadPublishedPosts();
    startAutoRefresh();
});

function setupEventListeners() {
    form.addEventListener('submit', handleFormSubmit);
    refreshBtn.addEventListener('click', refreshAllData);
    publishForm.addEventListener('submit', handlePublishSubmit);
    
    // Attach market card click handlers
    attachMarketCardListeners();
}

async function loadInitialData() {
    console.log('📊 Loading initial data...');
    refreshAllData();
}

// ============================================
// FORM HANDLING
// ============================================

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const pair = document.getElementById('currencyPair').value;
    const currentPrice = document.getElementById('currentPrice').value;
    const marketSignal = document.getElementById('marketSignal').value;
    const pips = document.getElementById('pips').value || 0;
    const priceChange = document.getElementById('priceChange').value || 0;
    const support = document.getElementById('support').value || 0;
    const resistance = document.getElementById('resistance').value || 0;

    if (!pair || !currentPrice || !marketSignal) {
        showFormMessage('Please fill in all required fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/update-forex`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                pair,
                currentPrice: parseFloat(currentPrice),
                marketSignal,
                pips: parseInt(pips),
                priceChange: parseFloat(priceChange),
                resistance: parseFloat(resistance),
                support: parseFloat(support)
            })
        });

        const result = await response.json();

        if (result.success) {
            showFormMessage(`✅ Update recorded for ${pair}!`, 'success');
            form.reset();
            
            // Update the price card
            updatePriceCard(pair.replace('/', '').toLowerCase(), {
                price: currentPrice,
                change: priceChange,
                signal: marketSignal,
                pips: pips,
                support: support,
                resistance: resistance
            });
            
            // Refresh data after 1 second
            setTimeout(refreshAllData, 1000);
        } else {
            showFormMessage('Error recording update: ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showFormMessage('Failed to connect to server. Is it running on port 3000?', 'error');
    }
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message show ${type}`;
    
    setTimeout(() => {
        formMessage.classList.add('hidden');
    }, 4000);
}

function updatePriceCard(pairId, data) {
    const card = document.getElementById(pairId + '-signal');
    if (card) {
        const signalEl = card.closest('.price-card').querySelector('.signal');
        signalEl.textContent = data.signal || '---';
        signalEl.className = `signal ${data.signal.toLowerCase()}`;
    }
}

// ============================================
// PUBLISHING FORM HANDLING
// ============================================

function handlePublishSubmit(e) {
    e.preventDefault();

    const marketCategory = document.getElementById('contentType').value; // 'Crypto' or 'Forex'
    const postTitle = document.getElementById('postTitle').value;
    const postContent = document.getElementById('postContent').value;
    const tags = document.getElementById('tags').value;

    // Check if market card was selected
    if (!selectedMarketCard || !selectedMarketType || !selectedPairName) {
        showPublishMessage('⚠️ Please select a market card first!', 'error');
        return;
    }

    if (!postTitle || !postTitle.trim()) {
        showPublishMessage('❌ Title is required', 'error');
        return;
    }

    if (!postContent || !postContent.trim()) {
        showPublishMessage('❌ Content is required', 'error');
        return;
    }

    try {
        // Prepare post data for backend
        const postData = {
            title: postTitle.trim(),
            content: postContent.trim(),
            tags: tags ? tags.split(',').map(t => t.trim()).filter(t => t) : [],
            marketCategory: selectedMarketType.charAt(0).toUpperCase() + selectedMarketType.slice(1) // 'Crypto' or 'Forex'
        };

        // Send to backend
        fetch(`${API_BASE}/api/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(postData)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                console.log('📝 Post published successfully:', data.data);
                
                // Show success message
                showPublishMessage(`✅ Post published to ${selectedPairName}!`, 'success');
                
                // Reset form
                publishForm.reset();
                document.getElementById('selectedPairInfo').textContent = 'Select a market card above';
                selectedMarketCard = null;
                selectedMarketType = null;
                selectedPairName = null;
                
                // Refresh the news feed
                loadPublishedPosts();
                
                // Auto-clear message after 3 seconds
                setTimeout(() => {
                    publishMessage.classList.add('hidden');
                }, 3000);
            } else {
                console.error('Backend error:', data);
                showPublishMessage(`❌ Error: ${data.error}`, 'error');
            }
        })
        .catch(error => {
            console.error('Error publishing post:', error);
            showPublishMessage('❌ Failed to publish post. Check console for details.', 'error');
        });
        
    } catch (error) {
        console.error('Error preparing post:', error);
        showPublishMessage('❌ Failed to prepare post', 'error');
    }
}

/**
 * Send post data to backend
 * @param {object} post - Post object
 * @param {string} marketType - 'crypto' or 'forex'
 * @param {string} pairName - Currency pair name
 */
function sendPostToBackend(post, marketType, pairName) {
    const postData = {
        ...post,
        marketType: marketType,
        pair: pairName
    };
    
    fetch(`${API_BASE}/api/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('✅ Post saved to backend:', data.data);
        } else {
            console.warn('⚠️ Backend warning:', data.message);
        }
    })
    .catch(error => {
        console.error('Error sending post to backend:', error);
    });
}

function showPublishMessage(message, type) {
    publishMessage.textContent = message;
    publishMessage.className = `publish-message show ${type}`;
}

// ============================================
// DATA FETCHING & DISPLAY
// ============================================

async function refreshAllData() {
    console.log('🔄 Refreshing data...');
    
    try {
        // Fetch history
        const historyResponse = await fetch(`${API_BASE}/api/history`);
        const historyData = await historyResponse.json();
        
        // Fetch statistics
        const statsResponse = await fetch(`${API_BASE}/api/statistics`);
        const statsData = await statsResponse.json();

        if (historyData.success && statsData.success) {
            updateStatistics(statsData.data);
            displayHistory(historyData.data);
            displayAnalytics(statsData.data);
        }
    } catch (error) {
        console.error('Error refreshing data:', error);
        showMessage('Failed to refresh data', 'error');
    }
}

function updateStatistics(stats) {
    document.getElementById('totalUpdates').textContent = stats.totalUpdates;
    document.getElementById('buySignals').textContent = stats.buySignals;
    document.getElementById('sellSignals').textContent = stats.sellSignals;
    document.getElementById('activePairs').textContent = stats.uniquePairs;
}

function displayHistory(history) {
    if (history.length === 0) {
        historyContainer.innerHTML = '<div class="no-data">No updates yet. Submit your first update!</div>';
        return;
    }

    const items = history.slice(0, 10).map(item => {
        const time = new Date(item.timestamp).toLocaleTimeString();
        const signalClass = item.marketSignal.toLowerCase();
        
        return `
            <div class="history-item">
                <div class="history-item-header">
                    <span class="history-pair">${item.pair}</span>
                    <span class="history-time">${time}</span>
                </div>
                <div class="history-details">
                    <span class="history-price">💰 $${item.currentPrice.toFixed(4)}</span>
                    <span class="history-signal">
                        <span class="signal-badge ${signalClass}">${item.marketSignal}</span>
                    </span>
                    ${item.pips ? `<span class="pips">📊 ${item.pips} pips</span>` : ''}
                </div>
            </div>
        `;
    }).join('');

    historyContainer.innerHTML = items;
}

function displayAnalytics(stats) {
    if (!stats.latest || stats.latest.length === 0) {
        analyticsContainer.innerHTML = '<div class="no-data">No analytics available yet</div>';
        return;
    }

    const items = `
        <div class="analytics-item">
            <div class="analytics-item-header">
                <strong>Total Trades</strong>
                <span>${stats.totalUpdates}</span>
            </div>
        </div>
        <div class="analytics-item">
            <div class="analytics-item-header">
                <strong>Buy Trades</strong>
                <span style="color: #22c55e;">${stats.buySignals}</span>
            </div>
        </div>
        <div class="analytics-item">
            <div class="analytics-item-header">
                <strong>Sell Trades</strong>
                <span style="color: #ef4444;">${stats.sellSignals}</span>
            </div>
        </div>
        <div class="analytics-item">
            <div class="analytics-item-header">
                <strong>Win Rate</strong>
                <span>${stats.totalUpdates > 0 ? ((stats.buySignals / stats.totalUpdates) * 100).toFixed(1) : 0}%</span>
            </div>
        </div>
        <div class="analytics-item">
            <div class="analytics-item-header">
                <strong>Active Pairs</strong>
                <span>${stats.uniquePairs}</span>
            </div>
        </div>
    `;

    analyticsContainer.innerHTML = items;
}

function refreshAllData() {
    console.log('🔄 Refreshing all data...');
    refreshBtn.style.animation = 'spin 0.6s linear';
    
    // Update market prices
    updateCryptoPrices();
    updateForexPrices();
    
    // Update news feed and statistics
    displayNewsFeed();
    
    fetch(`${API_BASE}/api/statistics`)
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                updateStatistics(data.data);
                displayHistory(data.data.latest);
                displayAnalytics(data.data);
            }
        })
        .catch(err => console.error('Error:', err))
        .finally(() => {
            refreshBtn.style.animation = '';
        });
}

function startAutoRefresh() {
    refreshTimer = setInterval(() => {
        refreshAllData();
    }, REFRESH_INTERVAL);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showMessage(message, type) {
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (refreshTimer) {
        clearInterval(refreshTimer);
    }
});

console.log('✅ Forex Dashboard app.js loaded successfully');
