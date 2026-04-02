import React from 'react'
import ReactDOM from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter as Router } from 'react-router-dom'
import App from './App'
import './index.css'

// Determine the base path based on environment
const basename = process.env.NODE_ENV === 'production' ? '/forex-protips/' : '/'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <Router basename={basename}>
        <App />
      </Router>
    </HelmetProvider>
  </React.StrictMode>,
)
