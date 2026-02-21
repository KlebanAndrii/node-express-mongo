const { AppError } = require('../errors');
const { OAuth } = require('../models');
const { comparePasswords, generateTokens, verifyToken } = require('../services');
const { constant } = require('../constants');

const login = async (req, res, next) => {
  try {
    if (!req.user) {
      return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
    }
    const { password: hashedPassword, _id, email, role } = req.user;
    const { password } = req.body;

    await comparePasswords(password, hashedPassword);

    const payload = { id: _id, email, role };
    const tokens = generateTokens(payload);

    await OAuth.findOneAndUpdate({ user: _id }, { ...tokens }, { upsert: true });

    res.json({ ...tokens, user: req.user });
  } catch (e) {
    next(e);
  }
};

const logout = async (req, res, next) => {
  try {
    const token = req.get(constant.AUTHORIZATION);

    await OAuth.deleteOne({ accessToken: token });

    res.status(204).end();
  } catch (e) {
    next(e);
  }
};

const refresh = async (req, res, next) => {
  try {
    const refreshToken = req.get(constant.AUTHORIZATION);

    const payload = verifyToken(refreshToken, 'refresh');

    await OAuth.deleteOne({ refreshToken });

    const { id, email, role } = payload;
    const tokens = generateTokens({ id, email, role });

    await OAuth.create({ ...tokens, user: id });

    res.json(tokens);
  } catch (e) {
    next(e);
  }
};

module.exports = { login, logout, refresh };
