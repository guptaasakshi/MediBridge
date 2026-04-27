const express = require('express');
const {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    updateAppointmentStatus,
} = require('../controllers/appointmentController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
    '/',
    protect,
    authorizeRoles('patient'),
    createAppointment
);

router.get(
    '/my',
    protect,
    authorizeRoles('patient'),
    getMyAppointments
);

router.get(
    '/doctor',
    protect,
    authorizeRoles('doctor'),
    getDoctorAppointments
);

router.patch(
    '/:id/status',
    protect,
    authorizeRoles('doctor', 'admin'),
    updateAppointmentStatus
);

module.exports = router;