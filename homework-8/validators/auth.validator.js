const Joi = require('joi');
const { regexp, roles } = require('../constants');

const emailSchema = Joi.string().pattern(regexp.EMAIL).required().messages({
  'string.pattern.base': 'Invalid email format',
  'any.required': 'Email is required',
});

const passwordSchema = Joi.string().min(6).max(30).required().messages({
  'string.min': 'Password must be at least 6 characters',
  'string.max': 'Password must be less than 30 characters',
  'any.required': 'Password is required',
});

const loginSchema = Joi.object({
  email: emailSchema,
  password: passwordSchema,
});

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(30).required(),
  email: emailSchema,
  password: passwordSchema,
  age: Joi.number().min(18).max(120),
  role: Joi.string().valid(...Object.values(roles)),
});

module.exports = {
  loginSchema,
  registerSchema,
};
