const pool = require('../db/db')

// ==============================
// GET ADMIN DASHBOARD STATS
// ==============================
const getAdminDashboardStats = async (req, res) => {
    try {

        // ==============================
        // TOTAL APPOINTMENTS
        // ==============================
        const appointmentsResult = await pool.query(`
            SELECT COUNT(*) AS total
            FROM appointments
            WHERE appointment_date = CURRENT_DATE
        `)

        // ==============================
        // TOTAL DOCTORS
        // ==============================
        const doctorsResult = await pool.query(`
            SELECT COUNT(*) AS total
            FROM doctors
            WHERE availability_status = 'available'
        `)

        // ==============================
        // HIGH RISK / CRITICAL
        // ==============================
        const riskResult = await pool.query(`
            SELECT COUNT(*) AS total
            FROM appointments
            WHERE LOWER(priority_level) IN ('high', 'urgent')
            AND appointment_date = CURRENT_DATE
        `)

        // ==============================
        // PENDING REPORTS
        // ==============================
        const pendingResult = await pool.query(`
            SELECT COUNT(*) AS total
            FROM reports
            WHERE LOWER(status) = 'pending'
        `)

        // ==============================
        // TODAY APPOINTMENTS
        // ==============================
        const todayAppointments = await pool.query(`
            SELECT
                a.id,
                a.appointment_date,
                a.appointment_time,
                a.status,
                a.priority_level,

                u.full_name AS patient_name,

                d.specialization,
                du.full_name AS doctor_name

            FROM appointments a

            JOIN patients p
            ON a.patient_id = p.id

            JOIN users u
            ON p.user_id = u.id

            JOIN doctors d
            ON a.doctor_id = d.id

            JOIN users du
            ON d.user_id = du.id

            WHERE a.appointment_date = CURRENT_DATE

            ORDER BY a.appointment_time ASC
        `)

        // ==============================
        // DOCTORS LIST
        // ==============================
        const doctorsList = await pool.query(`
            SELECT
                d.id,
                d.specialization,
                d.availability_status,
                d.experience_years,

                u.full_name

            FROM doctors d

            JOIN users u
            ON d.user_id = u.id

            ORDER BY u.full_name ASC
        `)

        // ==============================
        // DEPARTMENT LOAD
        // ==============================
        const departmentLoad = await pool.query(`
            SELECT
                d.specialization AS dept,
                COUNT(a.id) AS count

            FROM doctors d

            LEFT JOIN appointments a
            ON d.id = a.doctor_id
            AND a.appointment_date = CURRENT_DATE

            GROUP BY d.specialization

            ORDER BY count DESC
        `)

        // ==============================
        // PENDING APPROVALS
        // ==============================
        const pendingApprovals = await pool.query(`
            SELECT
                id,
                full_name,
                role,
                created_at
            FROM users
            WHERE role = 'doctor'
            ORDER BY created_at DESC
            LIMIT 5
        `)

        return res.status(200).json({
            success: true,

            stats: {
                totalAppointments:
                    appointmentsResult.rows[0].total,

                doctorsOnDuty:
                    doctorsResult.rows[0].total,

                highRiskPatients:
                    riskResult.rows[0].total,

                pendingReports:
                    pendingResult.rows[0].total,
            },

            appointments:
                todayAppointments.rows,

            doctors:
                doctorsList.rows,

            departmentLoad:
                departmentLoad.rows,

            pendingApprovals:
                pendingApprovals.rows,
        })

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch admin dashboard',
            error: error.message,
        })
    }
}

module.exports = {
    getAdminDashboardStats,
}