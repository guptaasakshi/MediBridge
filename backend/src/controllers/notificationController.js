const pool = require('../db/db')

// =======================
// GET MY NOTIFICATIONS
// =======================
const getMyNotifications = async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT *
            FROM notifications
            WHERE user_id = $1
            ORDER BY created_at DESC
            `,
            [req.user.id]
        )

        return res.status(200).json({
            success: true,
            notifications: result.rows
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch notifications',
            error: error.message
        })
    }
}

// =======================
// MARK ALL READ
// =======================
const markAllRead = async (req, res) => {

    try {

        await pool.query(
            `
            UPDATE notifications
            SET is_read = true
            WHERE user_id = $1
            `,
            [req.user.id]
        )

        return res.status(200).json({
            success: true,
            message: 'All notifications marked as read'
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Failed to update notifications',
            error: error.message
        })
    }
}

module.exports = {
    getMyNotifications,
    markAllRead
}