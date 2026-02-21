const { User } = require('../models');
const { createUser } = require('../validators');
const { AppError } = require('../errors');

const checkUserValidator = (req, res, next) => {
  try {
    const { error } = createUser.validate(req.body);

    if (error) {
      return next(new AppError(400, 'Validation error', 'VALIDATION_ERROR', error.details));
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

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
      next();
    } catch (e) {
      next(e);
    }
  };

module.exports = {
  checkUserValidator,
  checkIsEmailExist,
  getUserByDynamicParams,
};
