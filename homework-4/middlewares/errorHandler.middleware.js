const { ErrorApp } = require('../errors');

const buildErrorResponse = ({ name, message, status, code, stack }) => ({
  name,
  message,
  status,
  code,
  timestamp: new Date().toISOString(),
  ...(stack && { stack }),
});

const errorHandler = (err, req, res, _next) => {
  /* ===== Custom app errors ===== */
  if (err instanceof ErrorApp) {
    return res.status(err.status).json(err.toJSON());
  }

  /* ===== Mongoose validation ===== */
  if (err.name === 'ValidationError') {
    return res.status(400).json(
      buildErrorResponse({
        name: 'ValidationError',
        message: err.message,
        status: 400,
        code: 'VALIDATION_ERROR',
      })
    );
  }

  /* ===== Invalid ObjectId ===== */
  if (err.name === 'CastError') {
    return res.status(400).json(
      buildErrorResponse({
        name: 'CastError',
        message: 'Invalid ID',
        status: 400,
        code: 'INVALID_ID',
      })
    );
  }

  /* ===== Unexpected error ===== */
  console.error('❌ Unexpected error:', err);

  return res.status(500).json(
    buildErrorResponse({
      name: 'InternalServerError',
      message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error',
      status: 500,
      code: 'INTERNAL_ERROR',
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    })
  );
};

module.exports = errorHandler;
