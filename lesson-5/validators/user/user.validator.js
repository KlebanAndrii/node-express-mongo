const Joi = require('joi');
const { regexp } = require('../../constants');
const { userRolesEnum } = require('../../constants');

const singleGirlSchema = Joi.object().keys({
  name: Joi.string().required(),
  age: Joi.number().integer().min(18).max(100).required(),
});

const createUser = Joi.object().keys({
  name: Joi.string().min(2).max(30).required(),
  email: Joi.string().pattern(regexp.EMAIL_REGEX).required(),
  password: Joi.string().min(6).max(30).required(),
  age: Joi.number().min(0).max(120),
  role: Joi.string().allow(...Object.values(userRolesEnum)),

  year: Joi.number().integer().min(1900).max(new Date().getFullYear()),

  car: Joi.boolean(),
  girls: Joi.array().items(singleGirlSchema).when('car', {
    is: true,
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
});

module.exports = {
  createUser,
};
