const express = require('express');
const router = express.Router();

const {
    createOrUpdatePatientProfile,
    getPatientProfile,
    getMyAppointments,
    getMyReports,
    getMyPrescriptions
} = require('../controllers/patientControllerNew');

const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// PROFILE
router.get('/profile', protect, authorizeRoles('patient'), getPatientProfile);
router.post('/profile', protect, authorizeRoles('patient'), createOrUpdatePatientProfile);
router.put('/profile', protect, authorizeRoles('patient'), createOrUpdatePatientProfile);

// DASHBOARD
router.get('/appointments/my', protect, authorizeRoles('patient'), getMyAppointments);
router.get('/reports/my', protect, authorizeRoles('patient'), getMyReports);
router.get('/prescriptions/my', protect, authorizeRoles('patient'), getMyPrescriptions);

module.exports = router;