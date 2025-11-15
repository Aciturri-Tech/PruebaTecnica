const fs = require('fs').promises
const path = require('path')
const lockfile = require('proper-lockfile')
const logger = require('../utils/logger')

const DB_PATH = path.join(__dirname, '../data/database.json')
const LOCK_OPTIONS = {
  stale: 10000, // Consider lock stale after 10 seconds
  retries: {
    retries: 5,
    minTimeout: 100,
    maxTimeout: 1000
  }
}

class ProductsRepository {
  /**
   * Read database with file locking
   */
  async readDatabase() {
    let release
    try {
      // Acquire lock
      release = await lockfile.lock(DB_PATH, LOCK_OPTIONS)
      
      const data = await fs.readFile(DB_PATH, 'utf8')
      return JSON.parse(data)
    } catch (error) {
      if (error.code === 'ENOENT') {
        // File doesn't exist, create initial data
        const initialData = { products: [] }
        await this.writeDatabase(initialData)
        return initialData
      }
      
      logger.error('Error reading database:', error)
      throw new Error('Error al leer la base de datos')
    } finally {
      // Release lock
      if (release) {
        await release()
      }
    }
  }

  /**
   * Write database with file locking
   */
  async writeDatabase(data) {
    let release
    try {
      // Acquire lock
      release = await lockfile.lock(DB_PATH, LOCK_OPTIONS)
      
      await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8')
    } catch (error) {
      logger.error('Error writing database:', error)
      throw new Error('Error al escribir en la base de datos')
    } finally {
      // Release lock
      if (release) {
        await release()
      }
    }
  }

  /**
   * Get all products
   */
  async getAll() {
    const db = await this.readDatabase()
    return db.products
  }

  /**
   * Get product by ID
   */
  async getById(id) {
    const db = await this.readDatabase()
    return db.products.find(p => p.id === id)
  }

  /**
   * Create a new product
   */
  async create(productData) {
    const db = await this.readDatabase()
    
    const id = db.products.length 
      ? Math.max(...db.products.map(p => p.id)) + 1 
      : 1
    
    const newProduct = {
      id,
      ...productData,
      price: Number(productData.price) || 0,
      image: productData.image || 'https://placehold.co/300x200'
    }
    
    db.products.push(newProduct)
    await this.writeDatabase(db)
    
    return newProduct
  }

  /**
   * Update a product
   */
  async update(id, productData) {
    const db = await this.readDatabase()
    const productIndex = db.products.findIndex(p => p.id === id)
    
    if (productIndex === -1) {
      return null
    }
    
    const updatedProduct = {
      ...db.products[productIndex],
      ...(productData.name !== undefined && { name: productData.name }),
      ...(productData.category !== undefined && { category: productData.category }),
      ...(productData.price !== undefined && { price: Number(productData.price) }),
      ...(productData.image !== undefined && { image: productData.image })
    }
    
    db.products[productIndex] = updatedProduct
    await this.writeDatabase(db)
    
    return updatedProduct
  }

  /**
   * Delete a product
   */
  async delete(id) {
    const db = await this.readDatabase()
    const initialLength = db.products.length
    
    db.products = db.products.filter(p => p.id !== id)
    
    if (db.products.length === initialLength) {
      return false // Product not found
    }
    
    await this.writeDatabase(db)
    return true
  }
}

module.exports = new ProductsRepository()



