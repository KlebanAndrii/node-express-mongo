const path = require('path');

const express = require('express');
const expressHandlebars = require('express-handlebars');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const users = [
  {
    id: 1,
    name: 'Alice',
    age: 26,
    password: 'qwerrewq',
  },
  {
    id: 2,
    name: 'Bob',
    age: 24,
    password: 'qwerrewq',
  },
  {
    id: 3,
    name: 'Charlie',
    age: 55,
    password: 'qwerrewq',
  },
  {
    id: 4,
    name: 'Diana',
    age: 28,
    password: 'qwerrewq',
  },
  {
    id: 5,
    name: 'Ethan',
    age: 32,
    password: 'qwerrewq',
  },
  {
    id: 6,
    name: 'Fiona',
    age: 42,
    password: 'qwerrewq',
  },
  {
    id: 7,
    name: 'George',
    age: 37,
    password: 'qwerrewq',
  },
];

// ********************************************************************** */

app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

app.post('/', (req, res) => {
  console.log(req.body);
  console.log(req.query);
  res.json('POST TEST');
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = users.find((u) => u.id === userId);
  if (user) {
    res.json(user);
  } else {
    res.status(404).send({ error: 'User not found' });
  }
});

// ***************************************************************************** */

app.use(express.static(path.join(__dirname, 'static')));

app.set('view engine', '.hbs');
app.engine(
  '.hbs',
  expressHandlebars.engine({
    defaultLayout: false,
    extname: '.hbs',
  })
);
app.set('views', path.join(__dirname, 'static'));

app.get('/users', (req, res) => {
  res.render('users', { name: 'Diana', users });
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/login', (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).json({ error: 'Name and password required' });
  }
  const user = users.find((u) => u.name === name);
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }
  if (user.password !== password) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  res.json({
    success: true,
    user: { id: user.id, name: user.name, age: user.age },
  });
  return null;
});

// ************************* http://localhost:3000 ***************************** */

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
