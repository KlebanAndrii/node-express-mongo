require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const { userRouter, authRouter } = require('./routes');
const { constant } = require('./constants');

const app = express();

function _mongooseConnector() {
  mongoose.connect(constant.MONGO_URL_JAN);
  const db = mongoose.connection;
  db.on('error', (err) => {
    console.error('❌ MongoDB connection error:', err);
  });
  db.once('open', () => {
    console.log('✅ MongoDB connected successfully to jan-2026');
  });
}

function _handleErrors(err, req, res, _next) {
  console.error('❌ Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Unknown error',
    customCode: err.code || 0,
  });
}

function _notFoundHandler(req, res, next) {
  next({
    status: 404,
    message: 'Rout not found',
  });
}

_mongooseConnector();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'static')));

app.use('/auth', authRouter);
app.use('/users', userRouter);
app.use(/.*/, _notFoundHandler);
app.use(_handleErrors);

// ************************* http://localhost:3000 ************************** */

app.listen(constant.PORT, () => {
  console.log(`🚀 Server running at http://localhost:${constant.PORT}`);
});
