const jwt = require('jsonwebtoken');
const { constant } = require('../constants');

const generateTokens = (payload) => {
  const accessToken = jwt.sign(payload, constant.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign(payload, constant.REFRESH_TOKEN_SECRET, { expiresIn: '30d' });
  return {
    accessToken,
    refreshToken,
  };
};

const verifyToken = (token, tokenType = 'access') => {
  const secret =
    tokenType === 'access' ? constant.ACCESS_TOKEN_SECRET : constant.REFRESH_TOKEN_SECRET;
  return jwt.verify(token, secret);
};

module.exports = {
  generateTokens,
  verifyToken,
};
