const { User } = require('../models');
const { AppError } = require('../errors');
const { comparePasswords, hashPassword } = require('../services');
const { emailActions } = require('../constants');
const { sendMail } = require('../services');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({});

    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, age, email, role } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { name, age, email, role },
      { new: true, runValidators: true }
    );

    if (!user) {
      return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
    }

    await sendMail(email, emailActions.UPDATE_PROFILE, { userName: name });

    res.json({
      message: 'User updated successfully',
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(id).select('+password');

    if (!user) {
      return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
    }

    await comparePasswords(oldPassword, user.password);

    user.password = await hashPassword(newPassword);
    await user.save();

    await sendMail(user.email, emailActions.UPDATE_PASSWORD, { userName: user.name });

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return next(new AppError(404, 'User not found', 'USER_NOT_FOUND'));
    }

    await sendMail(user.email, emailActions.DELETE_ACCOUNT, { userName: user.name });

    res.json({
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  updatePassword,
};
