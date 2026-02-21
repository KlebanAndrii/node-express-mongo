const router = require('express').Router();
const { getUserByDynamicParams, checkAccessToken, checkRefreshToken } = require('../middlewares');
const { login, logout, refresh } = require('../controllers');

router.post('/login', getUserByDynamicParams('email'), login);

router.post('/logout', checkAccessToken, logout);

router.post('/refresh', checkRefreshToken, refresh);

module.exports = router;
