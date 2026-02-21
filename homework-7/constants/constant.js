module.exports = Object.freeze({
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  MONGO_URI_HOMEWORK: process.env.MONGO_URI_HOMEWORK || 'mongodb://localhost:27017/jan-2026',

  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || 'Access Secret',
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || 'Refresh Secret',

  AUTHORIZATION: 'Authorization',
});
