const { Router } = require('express');
const { userController } = require('../controllers');
const { userMiddleware } = require('../middlewares');

const router = Router();

router.get('/', userController.getAllUsers);

router.post('/signup', userController.createUser);

router.post('/login', userController.loginUser);

router.get('/:id', userMiddleware.checkIsUserPresent, userController.getUserById);

router.put('/:id', userMiddleware.checkIsUserPresent, userController.updateUserById);

router.patch('/:id/password', userMiddleware.checkIsUserPresent, userController.changePassword);

router.delete('/:id', userMiddleware.checkIsUserPresent, userController.deleteUserById);

module.exports = router;
