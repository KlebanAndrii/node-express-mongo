const router = require('express').Router();
const {
  getUserByDynamicParams,
  checkAccessToken,
  checkRefreshToken,
  checkIsEmailExist,
  validateSchema,
} = require('../middlewares');
const { loginSchema, registerSchema } = require('../validators');
const { register, login, logout, refresh } = require('../controllers');

router.post('/register', validateSchema(registerSchema), checkIsEmailExist, register);
router.post('/login', validateSchema(loginSchema), getUserByDynamicParams('email'), login);
router.post('/logout', checkAccessToken, logout);
router.post('/refresh', checkRefreshToken, refresh);

module.exports = router;
