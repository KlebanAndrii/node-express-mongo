const { userRolesEnum } = require('../constants');
const { userService } = require('../services');

module.exports = {
  checkIsUserPresent: (req, res, next) => {
    const { userId } = req.params;
    const userById = userService.findOneById(userId);
    if (!userById) {
      throw new Error('User not found');
    }
    req.user = userById;
    next();
  },
  checkIsAdminMiddleware: (req, res, next) => {
    const { role } = req.user;
    if (role !== userRolesEnum.ADMIN) {
      throw new Error('Not admin');
    }
    next();
  },
};
