const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// POST /api/auth/register  -> create user
router.post('/register', authController.register);

// POST /api/auth/login     -> email+password login (only for verified)
router.post('/login', authController.login);

module.exports = router;
