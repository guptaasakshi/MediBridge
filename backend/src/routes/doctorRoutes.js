const express = require('express')

const router = express.Router()

const {
    protect,
    authorizeRoles
} = require('../middleware/authMiddleware')

const {
    getDoctorProfile,
    getTodayAppointments,
    getPendingReports,
    createOrUpdateDoctorProfile,
    getDoctorById,
    getDoctorsByDepartment,
    getDoctorNotifications
} = require('../controllers/doctorController')

// =======================
// NOTIFICATIONS
// =======================
router.get(
    '/notifications',
    protect,
    authorizeRoles('doctor'),
    getDoctorNotifications
)

// =======================
// PROFILE
// =======================
router.get(
    '/profile',
    protect,
    authorizeRoles('doctor'),
    getDoctorProfile
)

router.post(
    '/profile',
    protect,
    authorizeRoles('doctor'),
    createOrUpdateDoctorProfile
)

// =======================
// APPOINTMENTS
// =======================
router.get(
    '/appointments/today',
    protect,
    authorizeRoles('doctor'),
    getTodayAppointments
)

// =======================
// REPORTS
// =======================
router.get(
    '/reports/pending',
    protect,
    authorizeRoles('doctor'),
    getPendingReports
)

// =======================
// GET DOCTORS BY DEPARTMENT
// IMPORTANT → ABOVE /:id
// =======================
router.get(
    '/department/:department',
    protect,
    getDoctorsByDepartment
)

// =======================
// GET DOCTOR BY ID
// =======================
router.get(
    '/:id',
    protect,
    getDoctorById
)

module.exports = router