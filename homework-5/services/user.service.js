const { User } = require('../models');
const { throwHttpError } = require('../errors');
const { authService } = require('.');

const getAllUsers = async (filters = {}) => {
  const { page = 1, limit = 10, role, search } = filters;

  const query = {};
  if (role) {
    query.role = role;
  }

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find(query).limit(limit).skip(skip).sort({ createdAt: -1 }),
    User.countDocuments(query),
  ]);

  return {
    users,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  return user;
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  return user;
};

const updateProfile = async (userId, updateData) => {
  const { name, age } = updateData;

  const allowedFields = { name, age };

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: allowedFields },
    { new: true, runValidators: true }
  );

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  return user;
};

const updateUser = async (userId, updateData) => {
  const { name, email, age, role } = updateData;

  const allowedFields = { name, email, age, role };

  if (email) {
    const existingUser = await User.findOne({ email, _id: { $ne: userId } });
    if (existingUser) {
      throwHttpError('USER_ALREADY_EXISTS');
    }
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: allowedFields },
    { new: true, runValidators: true }
  );

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  return user;
};

const updatePassword = async (userId, currentUser, passwords) => {
  const { oldPassword, newPassword } = passwords;

  const user = await User.findById(userId).select('+password');

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  if (currentUser.role !== 'admin') {
    const isMatch = await user.comparePassword(oldPassword);

    if (!isMatch) {
      throwHttpError('INVALID_OLD_PASSWORD');
    }

    const isSamePassword = await user.comparePassword(newPassword);

    if (isSamePassword) {
      throwHttpError('NEW_PASSWORD_SAME_AS_OLD');
    }
  }

  user.password = newPassword;

  user.tokenVersion = (user.tokenVersion || 0) + 1;

  await user.save();

  const newToken = authService.generateToken(user);

  return { token: newToken };
};

const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    throwHttpError('USER_NOT_FOUND');
  }

  return user;
};

module.exports = {
  getAllUsers,
  getUserById,
  getProfile,
  updateProfile,
  updateUser,
  updatePassword,
  deleteUser,
};
