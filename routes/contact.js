const express = require('express');
const { getContacts, createContact, updateContact, deleteContact } = require('../controllers/contactController');
const { auth, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, getContacts);
router.post('/', auth, createContact);  // Users can create contacts
router.put('/:id', auth, adminOnly, updateContact);
router.delete('/:id', auth, adminOnly, deleteContact);

module.exports = router;