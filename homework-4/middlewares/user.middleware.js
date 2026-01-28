const { ErrorApp } = require('../errors');
const { User } = require('../models');
const { responseCodesEnum } = require('../constants');

const checkIsUserPresent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userById = await User.findById(id);
    if (!userById) {
      throw new ErrorApp(responseCodesEnum.NOT_FOUND, 'User not found');
    }
    req.user = userById;
    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  checkIsUserPresent,
};
