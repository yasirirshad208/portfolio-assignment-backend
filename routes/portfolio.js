const express = require('express');
const { getProjects, createProject, updateProject, deleteProject } = require('../controllers/portfolioController');
const { auth, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getProjects);
router.post('/', auth, adminOnly, createProject);
router.put('/:id', auth, adminOnly, updateProject);
router.delete('/:id', auth, adminOnly, deleteProject);

module.exports = router;