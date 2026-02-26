const { register, login, logout, refresh } = require('./auth.controller');
const {
  getAllUsers,
  getUserById,
  updateUser,
  updatePassword,
  deleteUser,
} = require('./user.controller');

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  updatePassword,
  deleteUser,
  register,
  login,
  logout,
  refresh,
};
