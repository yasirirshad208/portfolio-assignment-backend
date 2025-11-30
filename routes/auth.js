const express = require('express');
const { signin, signout, signup } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.post('/signin', signin);
router.get('/signout', auth, signout);
router.post('/signup', signup);

module.exports = router;