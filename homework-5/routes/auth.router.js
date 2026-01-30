const express = require('express');

const router = express.Router();
const { loginSchema, registerSchema } = require('../validators/auth.validator');
const { validateMiddleware, userMiddleware, authMiddleware } = require('../middlewares');
const { authController } = require('../controllers');

router.post('/login', validateMiddleware.validate(loginSchema), authController.login);

router.post(
  '/register',
  validateMiddleware.validate(registerSchema),
  userMiddleware.checkEmailUnique,
  authController.register
);
router.get('/me', authMiddleware.authenticate, authController.getCurrentUser);

router.post('/logout', authMiddleware.authenticate, authController.logout);

module.exports = router;
