const fs = require('fs/promises');

const { constant } = require('../constants');

const getAll = async () => {
  const data = await fs.readFile(constant.USERS_DB_PATH, 'utf-8');
  return JSON.parse(data);
};

const writeAll = async (users) => {
  await fs.writeFile(constant.USERS_DB_PATH, JSON.stringify(users, null, 2));
};

const getById = async (id) => {
  const users = await getAll();
  return users.find((u) => u.id === id);
};

const create = async (user) => {
  const users = await getAll();
  users.push(user);
  await writeAll(users);
  return user;
};

const update = async (id, newData) => {
  const users = await getAll();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return null;
  }
  users[index] = { ...users[index], ...newData };
  await writeAll(users);
  return users[index];
};

const remove = async (id) => {
  const users = await getAll();
  const filtered = users.filter((u) => u.id !== id);
  await writeAll(filtered);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
