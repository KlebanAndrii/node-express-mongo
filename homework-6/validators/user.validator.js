const Joi = require('joi');
const { Regexp, Roles } = require('../constants');

const createUser = Joi.object().keys({
  name: Joi.string().min(2).max(30).required(),
  email: Joi.string().pattern(Regexp.EMAIL_REGEX).required(),
  password: Joi.string().min(6).max(30).required(),
  age: Joi.number().min(0).max(120),
  role: Joi.string().allow(...Object.values(Roles)),

  year: Joi.number().integer().min(1900).max(new Date().getFullYear()),
});

module.exports = {
  createUser,
};
