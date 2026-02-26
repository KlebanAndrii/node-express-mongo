const { User, OAuth } = require('../models');
const {
  comparePasswords,
  generateTokens,
  verifyToken,
  sendMail,
  hashPassword,
} = require('../services');
const { constant, emailActions } = require('../constants');

const register = async (req, res, next) => {
  try {
    const { password } = req.body;

    const hashedPassword = await hashPassword(password);

    await sendMail(req.body.email, emailActions.WELCOME, { userName: req.body.name });

    const user = await User.create({ ...req.body, password: hashedPassword });

    const userWithoutPassword = user.toObject();
    delete userWithoutPassword.password;

    res.status(201).json({ user: userWithoutPassword });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { password: hashedPassword, _id, name, email, role } = req.user;
    const { password } = req.body;

    await comparePasswords(password, hashedPassword);

    const payload = { id: _id, email, role };
    const tokens = generateTokens(payload);

    await OAuth.findOneAndUpdate({ user: _id }, { ...tokens }, { upsert: true });

    await sendMail(email, emailActions.LOGIN, { userName: name });

    res.json({ ...tokens, user: req.user });
  } catch (e) {
    next(e);
  }
};

const logout = async (req, res, next) => {
  try {
    const token = req.get(constant.AUTHORIZATION);

    await OAuth.deleteOne({ accessToken: token });

    await sendMail(req.user.email, emailActions.LOGOUT, { userName: req.user.name });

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

    await sendMail(req.user.email, emailActions.REFRESH, { userName: req.user.name });

    res.json(tokens);
  } catch (e) {
    next(e);
  }
};

module.exports = { register, login, logout, refresh };
