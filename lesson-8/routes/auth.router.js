const { Router } = require('express');
const { authController } = require('../controllers');
const { userMiddleware, authMiddleware } = require('../middlewares');

const router = Router();

router.post('/login', userMiddleware.getUserByDynamicParams('email'), authController.login);
router.post('/logout', authMiddleware.checkAccessToken, authController.logout);

module.exports = router;
