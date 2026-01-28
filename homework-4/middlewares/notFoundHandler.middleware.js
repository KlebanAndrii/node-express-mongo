const { ErrorApp } = require('../errors');

const notFoundHandler = (req, _res, _next) => {
  throw new ErrorApp(404, `Route ${req.originalUrl} not found`, 'NOT_FOUND');
};

module.exports = notFoundHandler;
