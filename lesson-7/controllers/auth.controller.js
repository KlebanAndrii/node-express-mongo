const { AUTHORIZATION } = require('../constants/constant');
const { OAuth } = require('../dataBase');
const { authHelper, passwordHasher } = require('../helpers');

const login = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new Error('Wrong email or password');
    }
    const { password: hashPassword, _id } = req.user;
    const { password } = req.body;
    await passwordHasher.compare(hashPassword, password);
    const tokenPair = authHelper.generateTokenPair();
    await OAuth.create({ ...tokenPair, user: _id });
    res.json({ ...tokenPair, user: req.user });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const token = req.get(AUTHORIZATION);
    await OAuth.deleteOne({ accessToken: token });
    console.log('Before delete:', token);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  logout,
};
