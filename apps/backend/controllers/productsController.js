const productsService = require('../services/productsService')
const StatusCodes = require('../utils/statusCodes')
const logger = require('../utils/logger')

/**
 * Get all products
 */
async function getAllProducts(req, res, next) {
  try {
    const products = await productsService.getAllProducts()
    
    // Simulate network latency in development
    if (process.env.NODE_ENV === 'development') {
      await new Promise(resolve => setTimeout(resolve, 300))
    }
    
    res.status(StatusCodes.OK).json(products)
  } catch (error) {
    next(error)
  }
}

/**
 * Get product by ID
 */
async function getProductById(req, res, next) {
  try {
    const id = Number(req.params.id)
    const product = await productsService.getProductById(id)
    
    res.status(StatusCodes.OK).json(product)
  } catch (error) {
    next(error)
  }
}

/**
 * Create a new product
 */
async function createProduct(req, res, next) {
  try {
    const { name, category, price, image } = req.body
    
    const newProduct = await productsService.createProduct({
      name,
      category,
      price,
      image
    })
    
    logger.info(`Product created: ${newProduct.id} - ${newProduct.name}`)
    res.status(StatusCodes.CREATED).json(newProduct)
  } catch (error) {
    next(error)
  }
}

/**
 * Update a product
 */
async function updateProduct(req, res, next) {
  try {
    const id = Number(req.params.id)
    const { name, category, price, image } = req.body
    
    const updatedProduct = await productsService.updateProduct(id, {
      name,
      category,
      price,
      image
    })
    
    logger.info(`Product updated: ${id} - ${updatedProduct.name}`)
    res.status(StatusCodes.OK).json(updatedProduct)
  } catch (error) {
    next(error)
  }
}

/**
 * Delete a product
 */
async function deleteProduct(req, res, next) {
  try {
    const id = Number(req.params.id)
    const result = await productsService.deleteProduct(id)
    
    logger.info(`Product deleted: ${id}`)
    res.status(StatusCodes.OK).json(result)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
}
