const { comparePasswords, hashPassword } = require('./password.service');
const { generateTokens, verifyToken } = require('./auth.service');

module.exports = {
  comparePasswords,
  hashPassword,
  generateTokens,
  verifyToken,
};
