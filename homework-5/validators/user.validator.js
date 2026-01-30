const Joi = require('joi');
const { Roles } = require('../constants');

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(30),
  age: Joi.number().min(18).max(120),
}).min(1);

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(30),
  email: Joi.string().email(),
  age: Joi.number().min(18).max(120),
  role: Joi.string().valid(...Object.values(Roles)),
}).min(1);

const updatePasswordSchema = Joi.object({
  oldPassword: Joi.string().min(6).required(),
  newPassword: Joi.string().min(6).required(),
  confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required(),
});

module.exports = {
  updateProfileSchema,
  updateUserSchema,
  updatePasswordSchema,
};
