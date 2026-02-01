const { User } = require('../dataBase');

const getUserByParamsInternal = (id) => {
  return User.findById(id).select('+password');
};

module.exports = {
  getUserByParamsInternal,
};
