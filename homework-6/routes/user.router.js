const { Router } = require('express');
const { userController } = require('../controllers');
const { userMiddleware } = require('../middlewares');

const router = Router();

router.get('/', userController.getAllUsers);
router.post(
  '/',
  userMiddleware.checkUserValidator,
  userMiddleware.checkIsEmailExist,
  userController.createUser
);
router.get('/:id', userMiddleware.findUserBy('id', 'params', '_id'), userController.getUserById);
router.put('/:id', userMiddleware.findUserBy('id', 'params', '_id'), userController.updateUserById);
router.delete(
  '/:id',
  userMiddleware.findUserBy('id', 'params', '_id'),
  userController.removeUserById
);

module.exports = router;
