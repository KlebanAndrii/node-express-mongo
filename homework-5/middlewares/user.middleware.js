const { User } = require('../models');
const { throwHttpError } = require('../errors');

const checkEmailUnique = async (req, res, next) => {
  try {
    const { email } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throwHttpError('USER_ALREADY_EXISTS');
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

const checkOwnership = async (req, res, next) => {
  try {
    const requestedUserId = req.params.id;
    const currentUserId = req.user.userId.toString();
    const userRole = req.user.role;

    if (userRole === 'admin') {
      return next();
    }

    if (requestedUserId !== currentUserId) {
      throwHttpError('FORBIDDEN');
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

const preventSelfDelete = async (req, res, next) => {
  try {
    const requestedUserId = req.params.id;
    const currentUserId = req.user.userId.toString();

    if (requestedUserId === currentUserId) {
      throwHttpError('CANNOT_DELETE_YOURSELF');
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  checkEmailUnique,
  checkOwnership,
  preventSelfDelete,
};
