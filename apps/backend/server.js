const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const config = require('./config')
const logger = require('./utils/logger')
const { errorHandler, notFound } = require('./middleware/errorHandler')
const rateLimiter = require('./middleware/rateLimiter')
const validateRequest = require('./middleware/validateRequest')
const productsController = require('./controllers/productsController')
const {
  createProductValidators,
  updateProductValidators,
  getProductByIdValidators,
  deleteProductValidators
} = require('./validators/productValidators')

const app = express()

// Middleware Configuration
// ======================

// CORS - Configured with allowed origins
app.use(cors({
  origin: config.cors.origin,
  credentials: true
}))

// Body parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// HTTP request logging
app.use(morgan('combined', {
  stream: {
    write: (message) => logger.info(message.trim())
  }
}))

// Rate limiting
app.use(rateLimiter)

// Routes
// ======

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.nodeEnv
  })
})

// API v1 routes
const API_PREFIX = `/api/${config.apiVersion}`

// Products endpoints with validation
app.get(`${API_PREFIX}/products`, productsController.getAllProducts)

app.get(
  `${API_PREFIX}/products/:id`,
  getProductByIdValidators,
  validateRequest,
  productsController.getProductById
)

app.post(
  `${API_PREFIX}/products`,
  createProductValidators,
  validateRequest,
  productsController.createProduct
)

app.put(
  `${API_PREFIX}/products/:id`,
  updateProductValidators,
  validateRequest,
  productsController.updateProduct
)

app.delete(
  `${API_PREFIX}/products/:id`,
  deleteProductValidators,
  validateRequest,
  productsController.deleteProduct
)

// 404 handler
app.use(notFound)

// Error handling middleware (must be last)
app.use(errorHandler)

// Start server
// ============
const PORT = config.port

app.listen(PORT, () => {
  logger.info(`✅ Backend running on port ${PORT}`)
  logger.info(`📍 Environment: ${config.nodeEnv}`)
  logger.info(`🔗 API: http://localhost:${PORT}${API_PREFIX}`)
  logger.info(`❤️  Health: http://localhost:${PORT}/health`)
})

module.exports = app
