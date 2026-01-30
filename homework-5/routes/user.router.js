const express = require('express');

const router = express.Router();

const { Roles } = require('../constants');
const {
  updateProfileSchema,
  updateUserSchema,
  updatePasswordSchema,
} = require('../validators/user.validator');
const { authMiddleware, validateMiddleware, userMiddleware } = require('../middlewares');
const { userController } = require('../controllers');

router.get('/profile', authMiddleware.authenticate, userController.getProfile);

router.put(
  '/profile',
  authMiddleware.authenticate,
  validateMiddleware.validate(updateProfileSchema),
  userController.updateProfile
);

router.get(
  '/',
  authMiddleware.authenticate,
  authMiddleware.authorize(Roles.ADMIN),
  userController.getAllUsers
);

router.get(
  '/:id',
  authMiddleware.authenticate,
  authMiddleware.authorize(Roles.ADMIN),
  userController.getUserById
);

router.put(
  '/:id',
  authMiddleware.authenticate,
  authMiddleware.authorize(Roles.ADMIN),
  validateMiddleware.validate(updateUserSchema),
  userController.updateUser
);

router.patch(
  '/:id/password',
  authMiddleware.authenticate,
  userMiddleware.checkOwnership,
  validateMiddleware.validate(updatePasswordSchema),
  userController.updatePassword
);

router.delete(
  '/:id',
  authMiddleware.authenticate,
  authMiddleware.authorize(Roles.ADMIN, Roles.MODERATOR),
  userMiddleware.preventSelfDelete,
  userController.deleteUser
);

module.exports = router;
