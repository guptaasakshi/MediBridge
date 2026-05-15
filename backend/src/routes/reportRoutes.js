const express = require('express')
const router = express.Router()

const { protect, authorizeRoles } = require('../middleware/authMiddleware')

const {
    generateReport,
    sendToDoctor,
    getMyReports,
    saveReport,
    addDoctorNotes,
    getDoctorReports,
    updateReportStatus
} = require('../controllers/reportController')

/* ================================
   📄 REPORT ROUTES
================================ */

// ✅ Generate AI PDF
router.post('/generate', protect, generateReport)

// ✅ Save draft report
router.post('/save', protect, saveReport)

// ✅ Patient: get own reports
router.get('/my', protect, getMyReports)

// ✅ Patient: send report to doctor
router.post('/send', protect, sendToDoctor)

// ✅ Doctor: get assigned reports
router.get(
    '/doctor',
    protect,
    authorizeRoles('doctor'),
    getDoctorReports
)

// ✅ Doctor: update status (approve/reject)
router.post(
    '/update-status',
    protect,
    authorizeRoles('doctor'),
    updateReportStatus
)

// ✅ Doctor: add notes + regenerate PDF
router.post(
    '/notes',
    protect,
    authorizeRoles('doctor'),
    addDoctorNotes
)

module.exports = router