const { userService } = require('../services');

const checkIsUserPresent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await userService.getById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    req.user = user;
    next();
  } catch (e) {
    next(e);
  }
};

const checkUserBody = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  next();
};

const checkIsEmailUnique = async (req, res, next) => {
  try {
    const { email } = req.body;
    const users = await userService.getAll();
    const isExist = users.some((u) => u.email === email);
    if (isExist) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    next();
  } catch (e) {
    next(e);
  }
};

module.exports = {
  checkIsUserPresent,
  checkUserBody,
  checkIsEmailUnique,
};
