const path = require('path');

const express = require('express');

const { userRouter } = require('./routes');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'static')));
app.use('/users', userRouter);

// ************************* http://localhost:3000 ************************** */

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
