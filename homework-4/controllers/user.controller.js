const { User } = require('../models');
const { responseCodesEnum } = require('../constants');

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({});

    res.json(users);
  } catch (error) {
    return next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    res.status(responseCodesEnum.CREATED).json({ message: 'User created successfully', user });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res
        .status(responseCodesEnum.UNAUTHORIZED)
        .json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res
        .status(responseCodesEnum.UNAUTHORIZED)
        .json({ message: 'Invalid email or password' });
    }

    const userObject = user.toObject();
    delete userObject.password;

    res.json({ message: 'Login successful', user: userObject });
  } catch (error) {
    return next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { user } = req;

    res.json(user);
  } catch (error) {
    return next(error);
  }
};

const updateUserById = async (req, res, next) => {
  try {
    const { user } = req;

    const updateData = { ...req.body };

    delete updateData.password;

    const updatedUser = await User.findByIdAndUpdate(user._id, updateData, {
      new: true,
      runValidators: true,
    });

    return res.json({
      message: 'User updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    return next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(id).select('+password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isValid = await user.comparePassword(currentPassword);

    if (!isValid) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    return next(error);
  }
};

const deleteUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.status(responseCodesEnum.NO_CONTENT).json({ message: 'User deleted successfully' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllUsers,
  createUser,
  loginUser,
  getUserById,
  updateUserById,
  changePassword,
  deleteUserById,
};
