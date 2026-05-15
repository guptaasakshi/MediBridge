const express = require('express')

const router = express.Router()

const {
    getMyNotifications,
    markAllRead
} = require('../controllers/notificationController')

const {
    protect
} = require('../middleware/authMiddleware')

// =======================
// GET NOTIFICATIONS
// =======================
router.get(
    '/',
    protect,
    getMyNotifications
)

// =======================
// MARK ALL READ
// =======================
router.patch(
    '/read-all',
    protect,
    markAllRead
)

module.exports = router