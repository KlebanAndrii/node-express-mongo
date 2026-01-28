const fs = require('fs').promises;
const path = require('path');

const express = require('express');
const expressHandlebars = require('express-handlebars');

const app = express();
const port = 3000;

// ************************ Handlebars settings ***************************** */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'static')));
app.set('view engine', '.hbs');
app.engine('.hbs', expressHandlebars.engine({ defaultLayout: false, extname: '.hbs' }));
app.set('views', path.join(__dirname, 'views'));

// ***************************** Login ***************************************/

// GET
app.get('/login', async (req, res) => {
  try {
    const fileUsers = path.join(__dirname, 'users.json');
    const data = await fs.readFile(fileUsers, 'utf8');
    const users = JSON.parse(data);

    if (users.length === 0) {
      res.render('sign', { message: 'Register first!' });
      return;
    }

    res.render('login');
  } catch (err) {
    res.render('sign', { message: 'Register first!' });
  }
});

// POST
app.post('/login', async (req, res) => {
  console.log('🔐 Login attempt:', req.body);

  const { name, password } = req.body;
  if (!name || !password) {
    return res.status(400).json({ error: 'Name and password required' });
  }

  const fileUsers = path.join(__dirname, 'users.json');

  try {
    const data = await fs.readFile(fileUsers, 'utf8');
    const users = JSON.parse(data);

    const user = users.find((u) => u.name === name && u.password === password);

    if (!user) {
      return res.status(401).json({ error: 'Incorrect username or password' });
    }

    console.log('✅ Login successful:', user.name);
    res.json({
      success: true,
      user: { name: user.name, ahe: user.age },
      message: 'Welcome!',
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
  return null;
});

// *************************** Sign Up *****************************************/
// GET
app.get('/sign', (req, res) => {
  res.render('sign');
});

// POST
app.post('/sign', async (req, res) => {
  console.log('📥 Received data:', req.body);

  const { name, age, password } = req.body;
  if (!name || !age || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const fileUsers = path.join(__dirname, 'users.json');
  console.log('📁 File path:', fileUsers);

  try {
    let users = [];
    try {
      const data = await fs.readFile(fileUsers, 'utf8');
      if (data.trim()) {
        users = JSON.parse(data);
      }
    } catch (err) {
      console.log('📄 The file is missing or damaged, create a new one');
      users = [];
    }

    if (users.find((u) => u.name === name)) {
      return res.status(400).json({ error: 'User exists' });
    }

    const newUser = { name, age: Number(age), password };
    users.push(newUser);

    await fs.writeFile(fileUsers, JSON.stringify(users, null, 2), 'utf8');

    console.log('✅ RECORDED SUCCESSFULLY:', newUser);
    res.json({ success: true, user: newUser });
  } catch (err) {
    console.error('❌ CRITICAL ERROR:', err);
    res.status(500).json({ error: 'Server error' });
  }
  return null;
});

// *************************** http://localhost:3000 ************************/

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
