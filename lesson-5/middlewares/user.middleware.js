const { userRolesEnum } = require('../constants');
const { User } = require('../dataBase');
const userValidator = require('../validators/user/user.validator');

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

module.exports = {
  checkUserValidation,
  checkIsEmailExist,

  checkIsUserPresent: async (req, res, next) => {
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
  },

  checkIsAdminMiddleware: (req, res, next) => {
    try {
      const { role } = req.user;

      if (role !== userRolesEnum.ADMIN) {
        throw new Error('Not admin');
      }
      next();
    } catch (e) {
      next(e);
    }
  },
};
