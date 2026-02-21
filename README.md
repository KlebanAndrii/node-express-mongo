# Node.js + Express + MongoDB
## dotenv + joi + bcrypt

### Lesson-1
const fs = require('fs');
const path = require('path');
fs.writeFile
fs.appendFile
fs.readFile
fs.mkdir
fs.readdir
fs.rm
fs.unlink
fs.rename

### Lesson-2
const express = require('express');
const expressHandlebars = require('express-handlebars');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get
app.post
app.set
app.engine
app.listen
req.params
req.query
req.body

### Lesson-3
const router = express.Router();
router.get
router.post
router.delete
controllers
middlewares
services

### Lesson-4
const mongoose = require('mongoose');
mongoose.connect
const db = mongoose.connection;
db.on
db.once
app.use(/.*/, _notFoundHandler);
app.use(_handleErrors);
const { Schema, model } = require('mongoose');
userSchema.virtual

### Lesson-5
const Joi = require('joi');
const bcrypt = require('bcrypt');

### Lesson-6
require('dotenv').config();

### Lesson-7
auth
router.post('/login', userMiddleware.getUserByDynamicParams('email'), authController.login);
router.post('/logout', authMiddleware.checkAccessToken, authController.logout);
