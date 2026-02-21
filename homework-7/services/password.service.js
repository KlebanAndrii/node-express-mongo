const bcrypt = require('bcrypt');
const { AppError } = require('../errors');

const comparePasswords = async (plainPassword, hashedPassword) => {
  const isMatch = await bcrypt.compare(plainPassword, hashedPassword);

  if (!isMatch) {
    throw new AppError(401, 'Wrong email or password', 'INVALID_CREDENTIALS');
  }

  return true;
};

const hashPassword = (password, saltRounds = 10) => bcrypt.hash(password, saltRounds);

module.exports = {
  comparePasswords,
  hashPassword,
};
