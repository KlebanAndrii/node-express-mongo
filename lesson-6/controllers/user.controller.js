const { responseCodesEnum } = require('../constants');
const { User } = require('../dataBase');
const { passwordHasher } = require('../helpers');

module.exports = {
  getAllUsers: async (req, res, next) => {
    try {
      const users = await User.find({});

      res.json(users);
    } catch (e) {
      next(e);
    }
  },

  createUser: async (req, res, next) => {
    try {
      const { password } = req.body;

      const hashedPassword = await passwordHasher.hash(password);

      const createUser = await User.create({ ...req.body, password: hashedPassword });

      res.status(responseCodesEnum.CREATED).json({ message: 'success', createUser });
    } catch (e) {
      next(e);
    }
  },

  deleteUserById: async (req, res, next) => {
    try {
      const { userId } = req.params;

      await User.findByIdAndDelete(userId);

      res.status(responseCodesEnum.NO_CONTENT).json({ message: 'User delete' });
    } catch (e) {
      next(e);
    }
  },

  getUserById: (req, res, next) => {
    try {
      const { user } = req;

      res.json(user);
    } catch (e) {
      next(e);
    }
  },

  updateUser: async (req, res, next) => {
    try {
      const { userId } = req.params;
      const updateData = req.body;

      if (updateData.password) {
        updateData.password = await passwordHasher.hash(updateData.password);
      }

      const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });

      res.json({ message: 'User updated', updatedUser });
    } catch (e) {
      next(e);
    }
  },
};
