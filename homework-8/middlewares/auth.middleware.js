const { constant } = require('../constants');
const { OAuth } = require('../models');
const { AppError } = require('../errors');
const { verifyToken } = require('../services');

const validateSchema = (schema) => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
      });

      if (error) {
        const errors = error.details.map((err) => ({
          field: err.path.join('.'),
          message: err.message,
        }));

        return next(new AppError(400, 'Validation error', 'VALIDATION_ERROR', errors));
      }

      req.body = value;
      return next();
    } catch (error) {
      return next(error);
    }
  };
};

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
  validateSchema,
};
