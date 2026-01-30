const { AppError } = require('../errors');

const notFoundHandler = (req, _res, _next) => {
  throw new AppError(404, `Route ${req.originalUrl} not found`, 'NOT_FOUND');
};

module.exports = notFoundHandler;
