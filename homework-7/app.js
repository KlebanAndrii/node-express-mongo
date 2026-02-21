require('dotenv').config();

const path = require('path');
const express = require('express');
const connectDB = require('./config/database');
const { constant } = require('./constants');
const { errorHandler, notFoundHandler } = require('./middlewares');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/auth', require('./routes/auth.router'));
app.use('/users', require('./routes/user.router'));

app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(constant.PORT, () => {
      console.log(`🚀 Example app listening at http://localhost:${constant.PORT}`);
      console.log(`🌍 Environment: ${constant.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.log('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
