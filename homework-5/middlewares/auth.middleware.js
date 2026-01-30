const { authService } = require('../services');
const { throwHttpError } = require('../errors');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throwHttpError('UNAUTHORIZED');
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      throwHttpError('UNAUTHORIZED');
    }

    const decoded = authService.verifyToken(token);

    const user = await authService.getUserById(decoded.userId);

    if (user.tokenVersion !== decoded.tokenVersion) {
      throwHttpError('TOKEN_EXPIRED');
    }

    req.user = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error) {
    next(error);
  }
};

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        throwHttpError('UNAUTHORIZED');
      }

      if (!allowedRoles.includes(req.user.role)) {
        throwHttpError('FORBIDDEN');
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = {
  authenticate,
  authorize,
};
