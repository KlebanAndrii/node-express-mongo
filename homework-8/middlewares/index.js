const { notFoundHandler, errorHandler } = require('./error.middleware');
const { checkIsEmailExist, getUserByDynamicParams } = require('./user.middleware');
const { checkAccessToken, checkRefreshToken, validateSchema } = require('./auth.middleware');

module.exports = {
  notFoundHandler,
  errorHandler,
  checkIsEmailExist,
  getUserByDynamicParams,
  checkAccessToken,
  checkRefreshToken,
  validateSchema,
};
