const express = require('express')

const router = express.Router()

const {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    updateAppointmentStatus,
    getDoctorSlots,
} = require('../controllers/appointmentController')

const {
    protect,
    authorizeRoles
} = require('../middleware/authMiddleware')

// =======================
// CREATE APPOINTMENT
// =======================
router.post(
    '/',
    protect,
    authorizeRoles('patient'),
    createAppointment
)

// =======================
// GET MY APPOINTMENTS
// =======================
router.get(
    '/my',
    protect,
    authorizeRoles('patient'),
    getMyAppointments
)

// =======================
// GET DOCTOR APPOINTMENTS
// =======================
router.get(
    '/doctor',
    protect,
    authorizeRoles('doctor'),
    getDoctorAppointments
)

// =======================
// UPDATE STATUS
// =======================
router.patch(
    '/:id/status',
    protect,
    authorizeRoles('doctor', 'admin'),
    updateAppointmentStatus
)

// =======================
// GET DOCTOR AVAILABLE SLOTS
// =======================
router.get(
    '/slots/:doctorId',
    protect,
    getDoctorSlots
)

module.exports = router