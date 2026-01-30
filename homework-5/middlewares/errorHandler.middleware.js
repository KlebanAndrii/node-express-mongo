const { AppError } = require('../errors');

const buildErrorResponse = ({ name, message, status, code, stack }) => ({
  name,
  message,
  status,
  code,
  timestamp: new Date().toISOString(),
  ...(stack && { stack }),
});

const errorHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json(err.toJSON());
  }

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
