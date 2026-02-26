const { loginSchema, registerSchema } = require('./auth.validator');
const { updatePasswordSchema, updateUserSchema } = require('./user.validator');

module.exports = {
  loginSchema,
  registerSchema,
  updatePasswordSchema,
  updateUserSchema,
};
