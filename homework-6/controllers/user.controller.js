const { User } = require('../models');
const { passwordService, userService } = require('../services');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({});

    res.json(users);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { password } = req.body;

    const hashedPassword = await passwordService.hashPassword(password);

    const user = await User.create({ ...req.body, password: hashedPassword });

    res.status(201).json({ message: 'success', user });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { user } = req;

    res.json(user);
  } catch (error) {
    next(error);
  }
};

const updateUserById = async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    res.json(user);
  } catch (e) {
    next(e);
  }
};

const removeUserById = async (req, res, next) => {
  try {
    await userService.remove(req.params.id);
    res.status(204).end();
  } catch (e) {
    next(e);
  }
};

module.exports = {
  getAllUsers,
  createUser,
  getUserById,
  updateUserById,
  removeUserById,
};
