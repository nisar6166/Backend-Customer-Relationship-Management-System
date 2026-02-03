const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getCases, addCase, updateCaseStatus } = require('../controllers/caseController');

router.get('/', auth, getCases);
router.post('/', auth, addCase);
router.patch('/:id', auth, updateCaseStatus);

module.exports = router;