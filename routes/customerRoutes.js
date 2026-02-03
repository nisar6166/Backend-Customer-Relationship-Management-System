const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getCustomers, addCustomer } = require('../controllers/customerController');

// Add 'auth' to routes
router.get('/', auth, getCustomers);
router.post('/', auth, addCustomer);

module.exports = router;