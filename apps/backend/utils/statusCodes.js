const { StatusCodes } = require('http-status-codes')

module.exports = {
  OK: StatusCodes.OK,
  CREATED: StatusCodes.CREATED,
  BAD_REQUEST: StatusCodes.BAD_REQUEST,
  NOT_FOUND: StatusCodes.NOT_FOUND,
  INTERNAL_SERVER_ERROR: StatusCodes.INTERNAL_SERVER_ERROR,
  UNPROCESSABLE_ENTITY: StatusCodes.UNPROCESSABLE_ENTITY
}



