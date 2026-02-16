const { User } = require('../models');

const update = async (id, newData) => {
  const user = await User.findOneAndUpdate({ _id: id }, newData, { new: true });
  return user;
};

const remove = async (id) => {
  const user = await User.findOneAndDelete({ _id: id });
  return user;
};

module.exports = {
  update,
  remove,
};
