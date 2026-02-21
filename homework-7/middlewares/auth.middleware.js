const { constant } = require('../constants');
const { OAuth } = require('../models');
const { AppError } = require('../errors');
const { verifyToken } = require('../services');

const checkAccessToken = async (req, res, next) => {
  try {
    const token = req.get(constant.AUTHORIZATION);

    if (!token) {
      return next(new AppError(401, 'Token not found', 'TOKEN_NOT_FOUND'));
    }

    const verified = verifyToken(token);

    if (!verified) {
      return next(new AppError(401, 'Token not valid', 'TOKEN_NOT_VALID'));
    }

    const tokenObject = await OAuth.findOne({ accessToken: token });

    if (!tokenObject) {
      return next(new AppError(401, 'Wrong token', 'WRONG_TOKEN'));
    }

    req.user = tokenObject.user;

    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError(401, 'Token expired', 'TOKEN_EXPIRED'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError(401, 'Token not valid', 'TOKEN_NOT_VALID'));
    }
    return next(error);
  }
};

const checkRefreshToken = async (req, res, next) => {
  try {
    const token = req.get(constant.AUTHORIZATION);

    if (!token) {
      return next(new AppError(401, 'Token not found', 'TOKEN_NOT_FOUND'));
    }

    const verified = verifyToken(token, 'refresh');

    if (!verified) {
      return next(new AppError(401, 'Token not valid', 'TOKEN_NOT_VALID'));
    }

    const tokenObject = await OAuth.findOne({ refreshToken: token });

    if (!tokenObject) {
      return next(new AppError(401, 'Wrong token', 'WRONG_TOKEN'));
    }

    req.user = tokenObject.user;

    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError(401, 'Token expired', 'TOKEN_EXPIRED'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError(401, 'Token not valid', 'TOKEN_NOT_VALID'));
    }
    return next(error);
  }
};

module.exports = {
  checkAccessToken,
  checkRefreshToken,
};
