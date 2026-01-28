const path = require('path');

const express = require('express');

const { constant } = require('./constants');
const { userRouter } = require('./routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/users', userRouter);

app.listen(constant.PORT, () => {
  console.log(`Example app listening at http://localhost:${constant.PORT}`);
});
