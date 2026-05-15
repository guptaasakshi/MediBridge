const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { generateTriage } = require('../controllers/aiController');

// POST
router.post('/triage', protect, generateTriage);

// GET latest (dummy for now)
router.get('/triage/latest', protect, (req, res) => {
    res.json({
        success: true,
        triage: null
    });
});

module.exports = router;