# 🚀 Forex Dashboard - Setup & Installation Guide

## 📋 System Requirements

- **Node.js 16+** (Download from https://nodejs.org)
- **npm 8+** (comes with Node.js)
- **Windows/Mac/Linux**

---

## 🔧 Installation Steps

### Step 1: Install Node.js & npm

**Windows:**
1. Download from https://nodejs.org (LTS version recommended)
2. Run the installer
3. Accept terms, click Next through the installer
4. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

**Mac:**
```bash
brew install node
node --version
npm --version
```

**Linux:**
```bash
sudo apt update
sudo apt install nodejs npm
node --version
npm --version
```

---

### Step 2: Navigate to Project Directory

Open PowerShell and navigate to the forex folder:

```powershell
cd C:\Users\bisma\Desktop\forex
```

---

### Step 3: Install Dependencies

Run this command to install required packages:

```powershell
npm install
```

This will install:
- **express** - Web server framework
- **cors** - Cross-Origin Resource Sharing
- **body-parser** - JSON request parsing

Wait for installation to complete (usually 30-60 seconds).

---

## ✅ Verification

Check that dependencies are installed:

```powershell
npm list
```

You should see:
```
forex-dashboard@1.0.0
├── body-parser@1.20.2
├── cors@2.8.5
└── express@4.18.2
```

---

## 🚀 Running the Server

### Option 1: Standard Run

```powershell
npm start
```

### Option 2: Development Mode (auto-restart on changes)

```powershell
npm run dev
```

### Expected Console Output

```
╔════════════════════════════════════════════════════╗
║     🚀 FOREX DASHBOARD SERVER STARTED              ║
╠════════════════════════════════════════════════════╣
║  📍 Server: http://localhost:3000                  ║
║  💾 Data File: history.json                        ║
║  📊 Dashboard: http://localhost:3000               ║
║  🔌 API Health: http://localhost:3000/api/health  ║
╚════════════════════════════════════════════════════╝
```

---

## 🌐 Access the Dashboard

1. Open your browser (Chrome, Firefox, Edge, Safari)
2. Navigate to: **http://localhost:3000**
3. You should see the Forex Trading Dashboard

---

## 📊 Dashboard Features

### Live Market Status
- Green indicator shows server is running
- Real-time updates every 30 seconds

### Price Cards
- **EUR/USD** - Euro vs US Dollar
- **GBP/USD** - British Pound vs US Dollar
- **USD/JPY** - US Dollar vs Japanese Yen

### Update Form
Submit market updates with:
- Currency Pair selection
- Current Price
- Market Signal (BUY/SELL)
- Optional: Pips, Price Change %, Support Level, Resistance Level

### Statistics
- Total Updates count
- BUY Signal count
- SELL Signal count
- Active Currency Pairs

### Recent Updates
- Shows last 10 updates
- Timestamps for each update
- Quick view of recent trades

---

## 📡 API Endpoints

### 1. **GET** `/api/health`
Health check endpoint
```powershell
curl http://localhost:3000/api/health
```

### 2. **POST** `/update-forex`
Submit new forex update
```powershell
$body = @{
    pair = "EUR/USD"
    currentPrice = 1.0850
    marketSignal = "BUY"
    pips = 25
    priceChange = 0.23
    support = 1.0825
    resistance = 1.0875
} | ConvertTo-Json

curl -X POST http://localhost:3000/update-forex `
     -ContentType "application/json" `
     -Body $body
```

### 3. **GET** `/api/history`
Get all forex updates
```powershell
curl http://localhost:3000/api/history
```

### 4. **GET** `/api/pair/:pair`
Get latest update for specific pair
```powershell
curl http://localhost:3000/api/pair/EUR/USD
```

### 5. **GET** `/api/statistics`
Get detailed statistics
```powershell
curl http://localhost:3000/api/statistics
```

### 6. **DELETE** `/api/history/clear`
Clear all history (development only)
```powershell
curl -X DELETE http://localhost:3000/api/history/clear
```

---

## 💾 Data Storage

All updates are saved to **history.json** in the project root:

```json
[
  {
    "id": 1234567890,
    "timestamp": "2026-04-01T14:30:45.123Z",
    "pair": "EUR/USD",
    "currentPrice": 1.0850,
    "marketSignal": "BUY",
    "pips": 25,
    "priceChange": 0.23,
    "resistance": 1.0875,
    "support": 1.0825
  }
]
```

---

## 🔧 Core Calculation Functions

The app includes these professional Forex calculations:

### `calculatePips(price1, price2)`
Calculates pip movement (0.0001 per pip)

### `calculatePriceChange(oldPrice, newPrice)`
Calculates percentage change

### `detectFVG(high1, low1, high2, low2)`
Detects Fair Value Gaps (bullish/bearish)

### `detectSupportResistance(currentPrice, support, resistance)`
Identifies proximity to support/resistance levels

### `calculateVolatility(prices)`
Computes price volatility using standard deviation

### `generateSignal(data)`
Generates BUY/SELL/HOLD signals based on technical analysis

---

## 🛑 Stopping the Server

Press `Ctrl + C` in the PowerShell terminal:

```powershell
^C
✋ Server shutting down...
```

---

## 🐛 Troubleshooting

### Issue: "npm: The term 'npm' is not recognized"
**Solution:** Node.js not installed or not added to PATH
- Restart PowerShell/CMD after installing Node.js
- Or reinstall Node.js

### Issue: "Port 3000 is already in use"
**Solution:** Another process is using port 3000
```powershell
# Find the process using port 3000
Get-NetTCPConnection -LocalPort 3000

# Kill the process (replace PID)
Stop-Process -Id <PID> -Force
```

### Issue: CORS errors when accessing from another origin
The server has CORS enabled by default. Check browser console for specific errors.

### Issue: Data not persisting
Check that **history.json** exists in the project root and is writable (not read-only).

---

## 📝 Project Structure

```
forex/
├── server.js          # Node.js Express server
├── index.html         # Frontend dashboard
├── style.css          # Styling (2000+ lines)
├── app.js             # Frontend logic & calculations
├── package.json       # NPM dependencies
├── history.json       # Data storage file
└── SETUP_GUIDE.md     # This file
```

---

## 🎨 Customization

### Change Server Port
Edit **server.js** line ~15:
```javascript
const PORT = 3001; // Change from 3000 to 3001
```

### Update Price Cards
Edit **index.html** to add/modify currency pairs in the price cards section

### Change Refresh Interval
Edit **app.js** line ~13:
```javascript
const REFRESH_INTERVAL = 60000; // Change from 30 seconds to 60
```

---

## 🚀 Next Steps

1. ✅ Installation complete
2. ✅ Server running on port 3000
3. ✅ Dashboard accessible
4. 📊 Submit your first market update
5. 📈 Monitor live trading data

---

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com)
- [Forex Trading Basics](https://www.investopedia.com)
- [HTTP API Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)

---

**✨ Your Forex Dashboard is ready to trade! 🚀**
