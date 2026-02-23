const {
  constant: { AUTHORIZATION },
  emailActions,
} = require('../constants');
const { OAuth } = require('../dataBase');
const { authHelper, passwordHasher } = require('../helpers');
const { mailService } = require('../services');

const login = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new Error('Wrong email or password');
    }
    const { password: hashPassword, _id, email } = req.user;
    const { password } = req.body;

    await passwordHasher.compare(hashPassword, password);

    await mailService.sendMail(email, emailActions.WELCOME, { userName: 'Ivan' });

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

    await mailService.sendMail('smokymolla888@gmail.com', emailActions.PASSWORD_CHANGED, {
      userName: 'Test',
    });

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login,
  logout,
};
