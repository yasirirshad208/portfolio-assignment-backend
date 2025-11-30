const express = require('express');
const { getEducations, createEducation, updateEducation, deleteEducation } = require('../controllers/educationController');
const { auth, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getEducations);
router.post('/', auth, adminOnly, createEducation);
router.put('/:id', auth, adminOnly, updateEducation);
router.delete('/:id', auth, adminOnly, deleteEducation);

module.exports = router;