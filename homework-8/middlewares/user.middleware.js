const { User } = require('../models');
const { AppError } = require('../errors');

const checkIsEmailExist = async (req, res, next) => {
  try {
    const { email } = req.body;
    const userByEmail = await User.findOne({ email });

    if (userByEmail) {
      return next(new AppError(409, 'User with this email already exists', 'USER_ALREADY_EXISTS'));
    }
    return next();
  } catch (error) {
    return next(error);
  }
};

const getUserByDynamicParams =
  (paramName, searchIn = 'body', dbKey = paramName) =>
  async (req, res, next) => {
    try {
      const paramValue = req[searchIn][paramName];
      const user = await User.findOne({ [dbKey]: paramValue }).select('+password');
      if (!user) {
        return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
      }
      req.user = user;
      return next();
    } catch (e) {
      return next(e);
    }
  };

module.exports = {
  checkIsEmailExist,
  getUserByDynamicParams,
};
