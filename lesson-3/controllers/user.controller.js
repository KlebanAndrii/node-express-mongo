const { userService } = require('../services');

module.exports = {
  getAllUsers: (req, res) => {
    const users = userService.findAll();
    res.json(users);
  },
  createUser: (req, res) => {
    userService.insertUser(req.body);
    res.json('success');
  },
  deleteUserById: (req, res) => {
    res.status(204).json(req.params.userId);
  },
  getUserById: (req, res) => {
    const { user } = req;
    res.json(user);
  },
};
