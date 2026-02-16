const { AppError } = require('../errors');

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

module.exports = errorHandler;
