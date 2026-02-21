const { User } = require('../models');
const { hashPassword } = require('../services');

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

    const hashedPassword = await hashPassword(password);

    const user = await User.create({ ...req.body, password: hashedPassword });

    res.status(201).json({ message: 'User created successfully', user });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  createUser,
};
