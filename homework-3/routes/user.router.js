const express = require('express');

const { userController } = require('../controllers');
const { userMiddleware } = require('../middlewares');

const router = express.Router();

router.get('/', userController.getAllUsers);
router.get('/:id', userMiddleware.checkIsUserPresent, userController.getUserById);

router.post(
  '/signup',
  userMiddleware.checkUserBody,
  userMiddleware.checkIsEmailUnique,
  userController.createUser
);
router.post('/login', userMiddleware.checkUserBody, userController.login);

router.put('/:id', userMiddleware.checkIsUserPresent, userController.updateUserById);
router.delete('/:id', userMiddleware.checkIsUserPresent, userController.removeUserById);

module.exports = router;
