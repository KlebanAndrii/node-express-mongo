require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const { User } = require('./dataBase');
const { passwordHasher } = require('./helpers');
const { userRouter } = require('./routes');

const app = express();
const port = 3000;

function _mongooseConnector() {
  mongoose.connect('mongodb://localhost:27017/jan-2026');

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

app.post('/auth', async (req, res) => {
  const { password, email } = req.body;

  const userByEmail = await User.findOne({ email }).select('+password');

  if (!userByEmail) {
    return res.status(401).json({ message: 'Wrong user email or password' });
  }

  await passwordHasher.compare(password, userByEmail.password);

  res.json(userByEmail);
});

app.use('/users', userRouter);
app.use(/.*/, _notFoundHandler);
app.use(_handleErrors);

// ************************* http://localhost:3000 ************************** */

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
