const { User } = require('../dataBase');
const userValidator = require('../validators/user/user.validator');

const checkIsUserPresent = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const userById = await User.findById(userId);

    if (!userById) {
      throw new Error('User not found');
    }

    req.user = userById;
    next();
  } catch (e) {
    next(e);
  }
};

const checkUserValidation = (req, res, next) => {
  try {
    const { error } = userValidator.createUser.validate(req.body);

    if (error) {
      throw new Error(error.details[0].message);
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
      throw new Error('User with this email already exists🤪');
    }
    return next();
  } catch (error) {
    return next(error);
  }
};

const checkUserRole =
  (rolesAllowed = []) =>
  (req, res, next) => {
    try {
      const { role } = req.user;

      if (!rolesAllowed.includes(role)) {
        throw new Error('User has no permissions to perform this action');
      }

      next();
    } catch (e) {
      next(e);
    }
  };

const getUserByDynamicParams =
  (paramName, searchIn = 'body', dbKey = paramName) =>
  async (req, res, next) => {
    try {
      const paramValue = req[searchIn][paramName];

      const user = await User.findOne({ [dbKey]: paramValue }).select('+password');

      if (!user) {
        throw new Error(`User with ${paramName} ${paramValue} not found`);
      }

      req.user = user;
      next();
    } catch (e) {
      next(e);
    }
  };

module.exports = {
  checkIsUserPresent,
  checkUserValidation,
  checkIsEmailExist,
  checkUserRole,
  getUserByDynamicParams,
};
