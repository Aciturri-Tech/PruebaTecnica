const { validationResult } = require('express-validator')
const StatusCodes = require('../utils/statusCodes')

const validateRequest = (req, res, next) => {
  const errors = validationResult(req)
  
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map(err => ({
      campo: err.path,
      mensaje: err.msg
    }))
    
    return res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({
      error: 'Errores de validación',
      detalles: formattedErrors
    })
  }
  
  next()
}

module.exports = validateRequest



