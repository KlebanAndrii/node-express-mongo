const router = require('express').Router();
const { updateUserSchema, updatePasswordSchema } = require('../validators');
const { validateSchema } = require('../middlewares');
const {
  getAllUsers,
  getUserById,
  updateUser,
  updatePassword,
  deleteUser,
} = require('../controllers');

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', validateSchema(updateUserSchema), updateUser);
router.patch('/:id/password', validateSchema(updatePasswordSchema), updatePassword);
router.delete('/:id', deleteUser);

module.exports = router;
