require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./config/database');
const { errorHandlerMiddleware, notFoundHandlerMiddleware } = require('./middlewares');
const { userRouter } = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/users', userRouter);

app.use(notFoundHandlerMiddleware);
app.use(errorHandlerMiddleware);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;
