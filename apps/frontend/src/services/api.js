const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const API_VERSION = '/api/v1'

/**
 * Cliente HTTP básico para hacer peticiones a la API
 */
class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL + API_VERSION
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    }

    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      
      // Handle non-JSON responses (like network errors)
      let data
      try {
        data = await response.json()
      } catch (e) {
        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`)
        }
        data = {}
      }

      if (!response.ok) {
        const errorMessage = data.error || data.message || `Error ${response.status}: ${response.statusText}`
        throw new Error(errorMessage)
      }

      return data
    } catch (error) {
      // Re-throw with original message if it's already an Error object
      if (error instanceof Error) {
        throw error
      }
      // Handle network errors or other non-Error exceptions
      throw new Error('Error de conexión con el servidor')
    }
  }

  get(endpoint) {
    return this.request(endpoint, { method: 'GET' })
  }

  post(endpoint, body) {
    return this.request(endpoint, { method: 'POST', body })
  }

  put(endpoint, body) {
    return this.request(endpoint, { method: 'PUT', body })
  }

  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' })
  }
}

export const apiClient = new ApiClient(API_BASE_URL)

