const pool = require('../db/db')

const getDoctorProfile = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
      SELECT 
        d.id,
        d.user_id,
        d.specialization,
        d.qualification,
        d.experience_years,
        d.consultation_fee,
        d.phone,
        d.availability_status,
        u.name,
        u.email
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE d.user_id = $1
      `,
            [userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor profile not found',
            })
        }

        return res.status(200).json({
            success: true,
            profile: result.rows[0],
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor profile',
            error: error.message,
        })
    }
}

const getTodayAppointments = async (req, res) => {
    try {
        const userId = req.user.id

        const doctorResult = await pool.query(
            `SELECT id FROM doctors WHERE user_id = $1`,
            [userId]
        )

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
            })
        }

        const doctorId = doctorResult.rows[0].id

        const result = await pool.query(
            `
      SELECT
        a.id,
        a.appointment_date,
        a.appointment_time,
        a.status,
        a.reason AS symptoms,
        p.id AS patient_id,
        u.name AS patient_name,
        p.age AS patient_age,
        CASE
          WHEN LOWER(a.reason) LIKE '%chest pain%' THEN 'Critical'
          WHEN LOWER(a.reason) LIKE '%breathlessness%' THEN 'Critical'
          WHEN LOWER(a.reason) LIKE '%fever%' THEN 'High'
          WHEN LOWER(a.reason) LIKE '%headache%' THEN 'Medium'
          ELSE 'Low'
        END AS priority,
        CASE
          WHEN LOWER(a.reason) LIKE '%chest pain%' THEN 'Possible cardiac concern'
          WHEN LOWER(a.reason) LIKE '%breathlessness%' THEN 'Respiratory distress risk'
          WHEN LOWER(a.reason) LIKE '%fever%' THEN 'Needs prompt review'
          ELSE 'Routine consultation'
        END AS risk_note
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE a.doctor_id = $1
        AND a.appointment_date = CURRENT_DATE
      ORDER BY a.appointment_time ASC
      `,
            [doctorId]
        )

        return res.status(200).json({
            success: true,
            appointments: result.rows,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch today appointments',
            error: error.message,
        })
    }
}

const getPendingReports = async (req, res) => {
    try {
        const userId = req.user.id

        const doctorResult = await pool.query(
            `SELECT id FROM doctors WHERE user_id = $1`,
            [userId]
        )

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
            })
        }

        const doctorId = doctorResult.rows[0].id

        const result = await pool.query(
            `
      SELECT
        r.id,
        r.report_name,
        r.status,
        r.created_at,
        u.name AS patient_name,
        CASE
          WHEN DATE(r.created_at) = CURRENT_DATE THEN 'Today'
          WHEN DATE(r.created_at) = CURRENT_DATE + INTERVAL '1 day' THEN 'Tomorrow'
          ELSE TO_CHAR(r.created_at, 'DD Mon')
        END AS due
      FROM reports r
      JOIN patients p ON r.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE r.doctor_id = $1
        AND LOWER(r.status) = 'pending'
      ORDER BY r.created_at DESC
      `,
            [doctorId]
        )

        return res.status(200).json({
            success: true,
            reports: result.rows,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch pending reports',
            error: error.message,
        })
    }
}

module.exports = {
    getDoctorProfile,
    getTodayAppointments,
    getPendingReports,
}