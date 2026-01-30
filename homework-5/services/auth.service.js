const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { throwHttpError } = require('../errors');

const generateToken = (user) => {
  const payload = {
    userId: user._id,
    email: user.email,
    role: user.role,
    tokenVersion: user.tokenVersion || 0,
  };

  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throwHttpError('TOKEN_EXPIRED');
    }
    if (error.name === 'JsonWebTokenError') {
      throwHttpError('INVALID_TOKEN');
    }

    throw error;
  }
};

const register = async (userData) => {
  const user = await User.create(userData);
  const token = generateToken(user);
  return { user, token };
};

const login = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    throwHttpError('INVALID_CREDENTIALS');
  }

  const token = generateToken(user);
  return { user, token };
};

const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }
  return user;
};

module.exports = {
  register,
  login,
  getUserById,
  generateToken,
  verifyToken,
};
