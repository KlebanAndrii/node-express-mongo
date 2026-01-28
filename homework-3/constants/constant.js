const path = require('path');

module.exports = {
  PORT: 3000,
  USERS_DB_PATH: path.join(__dirname, '..', 'dataBase', 'users.json'),
};
