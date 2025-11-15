const productsRepository = require('../repositories/productsRepository')
const { AppError } = require('../middleware/errorHandler')
const StatusCodes = require('../utils/statusCodes')

class ProductsService {
  /**
   * Get all products
   */
  async getAllProducts() {
    return await productsRepository.getAll()
  }

  /**
   * Get product by ID
   */
  async getProductById(id) {
    const product = await productsRepository.getById(id)
    
    if (!product) {
      throw new AppError('Producto no encontrado', StatusCodes.NOT_FOUND)
    }
    
    return product
  }

  /**
   * Create a new product
   */
  async createProduct(productData) {
    // Business logic can be added here (e.g., duplicate checks, pricing rules)
    return await productsRepository.create(productData)
  }

  /**
   * Update a product
   */
  async updateProduct(id, productData) {
    const updatedProduct = await productsRepository.update(id, productData)
    
    if (!updatedProduct) {
      throw new AppError('Producto no encontrado', StatusCodes.NOT_FOUND)
    }
    
    return updatedProduct
  }

  /**
   * Delete a product
   */
  async deleteProduct(id) {
    const deleted = await productsRepository.delete(id)
    
    if (!deleted) {
      throw new AppError('Producto no encontrado', StatusCodes.NOT_FOUND)
    }
    
    return { success: true, message: 'Producto eliminado correctamente' }
  }
}

module.exports = new ProductsService()



