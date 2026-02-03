const express = require('express');

const { userController } = require('../controllers');
const { userMiddleware } = require('../middlewares');
const { UserRolesEnum } = require('../constants');

const router = express.Router();

router.get('/', userController.getAllUsers);
router.post(
  '/',
  userMiddleware.checkUserValidation,
  userMiddleware.checkIsEmailExist,
  userController.createUser
);

// router.get('/:userId', userMiddleware.checkIsUserPresent, userController.getUserById);
// router.put('/:userId', userMiddleware.checkIsUserPresent, userController.updateUser);
// router.delete(
//   '/:userId',
//   userMiddleware.checkUserRole([userRolesEnum.ADMIN]),
//   userMiddleware.checkIsUserPresent,
//   userController.deleteUserById
// );

router.use('/:userId', userMiddleware.getUserByDynamicParams('userId', 'params', '_id'));
router
  .route('/:userId')
  .get(userController.getUserById)
  .put(userController.updateUser)
  .delete(userMiddleware.checkUserRole([UserRolesEnum.ADMIN]), userController.deleteUserById);

module.exports = router;
