const express = require('express')

const router = express.Router()

const {
    protect,
    authorizeRoles
} = require('../middleware/authMiddleware')

const {
    getAdminDashboardStats
} = require('../controllers/adminController')

// ==================================
// ADMIN DASHBOARD
// ==================================
router.get(
    '/dashboard',
    protect,
    authorizeRoles('admin'),
    getAdminDashboardStats
)

module.exports = router