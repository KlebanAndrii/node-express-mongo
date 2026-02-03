const jwt = require('jsonwebtoken');
const { promisify } = require('util');

const { Constant } = require('../constants');

const verifyPromise = promisify(jwt.verify);

const generateTokenPair = () => {
  const accessToken = jwt.sign({}, Constant.ACCESS_TOKEN_SECRET, { expiresIn: '10m' });
  const refreshToken = jwt.sign({}, Constant.REFRESH_TOKEN_SECRET, { expiresIn: '30d' });
  return {
    accessToken,
    refreshToken,
  };
};

const verifyToken = async (token, tokenType = 'access') => {
  const secretWord =
    tokenType === 'access' ? Constant.ACCESS_TOKEN_SECRET : Constant.REFRESH_TOKEN_SECRET;
  await verifyPromise(token, secretWord);
};

module.exports = {
  generateTokenPair,
  verifyToken,
};
