const { User } = require('../models');
const { userValidator } = require('../validators');
const { AppError } = require('../errors');

const checkUserValidator = (req, res, next) => {
  try {
    const { error } = userValidator.createUser.validate(req.body);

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

const findUserBy =
  (paramName, searchIn = 'body', dbKey = paramName) =>
  async (req, res, next) => {
    try {
      const source = req[searchIn];
      const paramValue = source?.[paramName];

      if (!paramValue) {
        return next(new AppError(400, `Missing ${paramName}`, 'MISSING_PARAM'));
      }

      const user = await User.findOne({ [dbKey]: paramValue }).select('+password');

      if (!user) {
        return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
      }

      req.user = user;
      return next();
    } catch (error) {
      return next(error);
    }
  };

module.exports = {
  checkUserValidator,
  checkIsEmailExist,
  findUserBy,
};
