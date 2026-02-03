module.exports = {
  PORT: process.env.PORT || 3000,
  MONGO_URL_JAN: process.env.MONGO_URL_JAN || 'mongodb://localhost:27017/jan-2026',

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || 'Access Secret',
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || 'Refresh Secret',

  AUTHORIZATION: 'Authorization',
};
