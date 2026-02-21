const { notFoundHandler, errorHandler } = require('./error.middleware');
const {
  checkUserValidator,
  checkIsEmailExist,
  getUserByDynamicParams,
} = require('./user.middleware');
const { checkAccessToken, checkRefreshToken } = require('./auth.middleware');

module.exports = {
  notFoundHandler,
  errorHandler,
  checkUserValidator,
  checkIsEmailExist,
  getUserByDynamicParams,
  checkAccessToken,
  checkRefreshToken,
};
