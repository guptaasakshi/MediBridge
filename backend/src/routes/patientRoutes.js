const express = require('express');
const router = express.Router();

const {
    createOrUpdatePatientProfile,
    getPatientProfile,
} = require('../controllers/patientController');

const { protect, authorizeRoles } = require('../middleware/authMiddleware');

console.log('createOrUpdatePatientProfile:', createOrUpdatePatientProfile);
console.log('getPatientProfile:', getPatientProfile);
console.log('protect:', protect);
console.log('authorizeRoles:', authorizeRoles);
console.log('authorizeRoles(patient):', typeof authorizeRoles === 'function' ? authorizeRoles('patient') : 'authorizeRoles not a function');

router.get('/profile', protect, authorizeRoles('patient'), getPatientProfile);
router.post('/profile', protect, authorizeRoles('patient'), createOrUpdatePatientProfile);
router.put('/profile', protect, authorizeRoles('patient'), createOrUpdatePatientProfile);

module.exports = router;