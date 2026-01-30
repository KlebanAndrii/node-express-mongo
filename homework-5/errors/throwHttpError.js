const AppError = require('./AppError');
const Errors = require('./error-messages');

function throwHttpError(key) {
  const error = Errors[key];
  if (!error) {
    throw new AppError(500, 'Unknown error', '500.999');
  }

  const status = parseInt(error.code.split('.')[0], 10);

  throw new AppError(status, error.message, error.code, error.details);
}

module.exports = throwHttpError;
