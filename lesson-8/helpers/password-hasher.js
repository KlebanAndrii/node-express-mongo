const bcrypt = require('bcrypt');
const { ErrorHandler } = require('../errors');

module.exports = {
  compare: async (hashedPassword, password) => {
    const isPasswordMatched = await bcrypt.compare(password, hashedPassword);

    if (!isPasswordMatched) {
      throw new ErrorHandler(401, 'Wrong user email or password');
    }
  },

  hash: (password, saltRounds = 10) => bcrypt.hash(password, saltRounds),
};
