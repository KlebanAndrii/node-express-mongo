const { getAllUsers, createUser } = require('./user.controller');
const { login, logout, refresh } = require('./auth.controller');

module.exports = {
  getAllUsers,
  createUser,
  login,
  logout,
  refresh,
};
