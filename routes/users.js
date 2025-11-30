const express = require('express');
const { getUsers, updateUserRole } = require('../controllers/userController');
const { auth, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, adminOnly, getUsers);
router.put('/:id/role', auth, adminOnly, updateUserRole);

module.exports = router;