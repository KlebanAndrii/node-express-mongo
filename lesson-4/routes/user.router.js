const express = require('express');

const { userController } = require('../controllers');
const { userMiddleware } = require('../middlewares');

const router = express.Router();

router.get('/', userController.getAllUsers);
router.post('/', userController.createUser);
router.delete('/:userId', userController.deleteUserById);
router.get('/:userId', userMiddleware.checkIsUserPresent, userController.getUserById);

module.exports = router;
