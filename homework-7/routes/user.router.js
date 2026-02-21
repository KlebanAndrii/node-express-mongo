const router = require('express').Router();
const { getAllUsers, createUser } = require('../controllers');
const { checkUserValidator, checkIsEmailExist } = require('../middlewares');

router.get('/', getAllUsers);
router.post('/register', checkUserValidator, checkIsEmailExist, createUser);

module.exports = router;
