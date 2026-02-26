const { comparePasswords, hashPassword } = require('./password.service');
const { generateTokens, verifyToken } = require('./auth.service');
const { sendMail } = require('./mail.service');

module.exports = {
  comparePasswords,
  hashPassword,
  generateTokens,
  verifyToken,
  sendMail,
};
