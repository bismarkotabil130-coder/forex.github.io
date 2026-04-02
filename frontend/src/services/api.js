import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const forexAPI = {
  // Get all articles/posts
  getAllArticles: async () => {
    try {
      const response = await apiClient.get('/api/articles')
      return response.data
    } catch (error) {
      console.error('Error fetching articles:', error)
      return []
    }
  },

  // Get single article by ID
  getArticleById: async (id) => {
    try {
      const response = await apiClient.get(`/api/articles/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching article:', error)
      return null
    }
  },

  // Get featured articles
  getFeaturedArticles: async (limit = 5) => {
    try {
      const response = await apiClient.get('/api/articles/featured', {
        params: { limit }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching featured articles:', error)
      return []
    }
  },

  // Get articles by category/type
  getArticlesByType: async (type) => {
    try {
      const response = await apiClient.get('/api/articles/type', {
        params: { type }
      })
      return response.data
    } catch (error) {
      console.error('Error fetching articles by type:', error)
      return []
    }
  },

  // Publish a new post
  publishPost: async (postData) => {
    try {
      const response = await apiClient.post('/api/posts', postData)
      return response.data
    } catch (error) {
      console.error('Error publishing post:', error)
      throw error
    }
  },

  // Get history/all published content
  getHistory: async () => {
    try {
      const response = await apiClient.get('/api/history')
      return response.data
    } catch (error) {
      console.error('Error fetching history:', error)
      return []
    }
  }
}

export default apiClient
