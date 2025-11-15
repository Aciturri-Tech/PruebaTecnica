const { body, param } = require('express-validator')

const createProductValidators = [
  body('name')
    .trim()
    .notEmpty().withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres')
    .escape(),
  
  body('category')
    .trim()
    .notEmpty().withMessage('La categoría es requerida')
    .isLength({ min: 2, max: 50 }).withMessage('La categoría debe tener entre 2 y 50 caracteres')
    .escape(),
  
  body('price')
    .notEmpty().withMessage('El precio es requerido')
    .isFloat({ min: 0 }).withMessage('El precio debe ser un número mayor o igual a 0')
    .toFloat(),
  
  body('image')
    .optional()
    .trim()
    .isURL().withMessage('La imagen debe ser una URL válida')
]

const updateProductValidators = [
  param('id')
    .notEmpty().withMessage('El ID es requerido')
    .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo')
    .toInt(),
  
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('El nombre debe tener entre 2 y 100 caracteres')
    .escape(),
  
  body('category')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('La categoría debe tener entre 2 y 50 caracteres')
    .escape(),
  
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('El precio debe ser un número mayor o igual a 0')
    .toFloat(),
  
  body('image')
    .optional()
    .trim()
    .isURL().withMessage('La imagen debe ser una URL válida')
]

const getProductByIdValidators = [
  param('id')
    .notEmpty().withMessage('El ID es requerido')
    .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo')
    .toInt()
]

const deleteProductValidators = [
  param('id')
    .notEmpty().withMessage('El ID es requerido')
    .isInt({ min: 1 }).withMessage('El ID debe ser un número entero positivo')
    .toInt()
]

module.exports = {
  createProductValidators,
  updateProductValidators,
  getProductByIdValidators,
  deleteProductValidators
}



