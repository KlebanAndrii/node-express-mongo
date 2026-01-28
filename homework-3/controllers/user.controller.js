const { randomUUID } = require('crypto');

const { userService } = require('../services');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAll();
    res.json(users);
  } catch (e) {
    next(e);
  }
};

const getUserById = (req, res) => {
  res.json(req.user);
};

const createUser = async (req, res, next) => {
  try {
    const user = await userService.create({
      id: randomUUID(),
      ...req.body,
    });
    res.status(201).json(user);
  } catch (e) {
    next(e);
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

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const users = await userService.getAll();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      return res.status(404).json({ message: 'User not found, please sign up' });
    }
    res.json({ message: 'Login successful', user });
  } catch (e) {
    next(e);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUserById,
  removeUserById,
  login,
};
