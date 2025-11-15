const logger = require('../utils/logger')
const StatusCodes = require('../utils/statusCodes')

class AppError extends Error {
  constructor(message, statusCode, isOperational = true) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = isOperational
    Error.captureStackTrace(this, this.constructor)
  }
}

const errorHandler = (err, req, res, next) => {
  let error = { ...err }
  error.message = err.message
  error.statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR

  // Log error
  logger.error({
    message: error.message,
    statusCode: error.statusCode,
    stack: err.stack,
    path: req.path,
    method: req.method
  })

  // Mongoose/MongoDB errors
  if (err.name === 'ValidationError') {
    error.message = 'Error de validación'
    error.statusCode = StatusCodes.BAD_REQUEST
  }

  if (err.name === 'CastError') {
    error.message = 'ID de recurso inválido'
    error.statusCode = StatusCodes.BAD_REQUEST
  }

  // Duplicate key error
  if (err.code === 11000) {
    error.message = 'El recurso ya existe'
    error.statusCode = StatusCodes.BAD_REQUEST
  }

  // JSON parse error
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    error.message = 'JSON inválido en el cuerpo de la petición'
    error.statusCode = StatusCodes.BAD_REQUEST
  }

  res.status(error.statusCode).json({
    error: error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  })
}

const notFound = (req, res, next) => {
  const error = new AppError(
    `Ruta no encontrada - ${req.originalUrl}`,
    StatusCodes.NOT_FOUND
  )
  next(error)
}

module.exports = { errorHandler, notFound, AppError }



