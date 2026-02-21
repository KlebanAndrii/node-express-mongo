const AppError = require('../errors/AppError');

const errorHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    res.status(err.status).json({
      status: 'error',
      message: err.message,
      customCode: err.customCode,
      details: err.details,
    });
  } else {
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
    });
  }
};

const notFoundHandler = (req, _res, _next) => {
  throw new AppError(404, `Route ${req.originalUrl} not found`, 'NOT_FOUND');
};

module.exports = { errorHandler, notFoundHandler };
