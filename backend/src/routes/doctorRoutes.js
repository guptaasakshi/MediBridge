const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')
const {
    getDoctorProfile,
    getTodayAppointments,
    getPendingReports,
} = require('../controllers/doctorController')

router.get('/profile', authMiddleware, getDoctorProfile)
router.get('/appointments/today', authMiddleware, getTodayAppointments)
router.get('/reports/pending', authMiddleware, getPendingReports)

module.exports = router