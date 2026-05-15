const pool = require('../db/db')

// ================= PROFILE =================

// CREATE / UPDATE PROFILE
const createOrUpdatePatientProfile = async (req, res) => {
    try {
        const { age, gender, phone, blood_group, address } = req.body

        if (!phone) {
            return res.status(400).json({
                success: false,
                message: 'Phone number is required',
            })
        }

        const userId = req.user.id

        const existing = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (existing.rows.length > 0) {
            const updated = await pool.query(
                `
                UPDATE patients
                SET
                    age = $1,
                    gender = $2,
                    phone = $3,
                    blood_group = $4,
                    address = $5
                WHERE user_id = $6
                RETURNING *
                `,
                [
                    age || null,
                    gender || null,
                    phone,
                    blood_group || null,
                    address || null,
                    userId
                ]
            )

            return res.status(200).json({
                success: true,
                message: 'Profile updated successfully',
                profile: updated.rows[0],
            })
        }

        const inserted = await pool.query(
            `
            INSERT INTO patients (
                user_id,
                age,
                gender,
                phone,
                blood_group,
                address
            )
            VALUES ($1,$2,$3,$4,$5,$6)
            RETURNING *
            `,
            [
                userId,
                age || null,
                gender || null,
                phone,
                blood_group || null,
                address || null
            ]
        )

        return res.status(201).json({
            success: true,
            message: 'Profile created successfully',
            profile: inserted.rows[0],
        })

    } catch (error) {
        console.log('CREATE/UPDATE PATIENT PROFILE ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to save profile',
            error: error.message
        })
    }
}

// GET PROFILE
const getPatientProfile = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
            SELECT
                p.*,
                u.full_name,
                u.email
            FROM patients p
            JOIN users u ON p.user_id = u.id
            WHERE p.user_id = $1
            `,
            [userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Profile not found'
            })
        }

        return res.status(200).json({
            success: true,
            profile: result.rows[0]
        })

    } catch (error) {
        console.log('GET PATIENT PROFILE ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch profile',
            error: error.message
        })
    }
}

// ================= DASHBOARD =================

// APPOINTMENTS
const getMyAppointments = async (req, res) => {
    try {
        const userId = req.user.id

        const patientResult = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patientResult.rows.length === 0) {
            return res.status(200).json({
                success: true,
                appointments: []
            })
        }

        const patientId = patientResult.rows[0].id

        const result = await pool.query(
            `
            SELECT
                a.*,
                d.specialization,
                d.department,
                d.consultation_fee,
                d.hospital_name,
                u.full_name AS doctor_name
            FROM appointments a
            JOIN doctors d ON a.doctor_id = d.id
            JOIN users u ON d.user_id = u.id
            WHERE a.patient_id = $1
            ORDER BY a.appointment_date DESC, a.appointment_time DESC
            `,
            [patientId]
        )

        return res.status(200).json({
            success: true,
            appointments: result.rows
        })

    } catch (error) {
        console.log('GET MY APPOINTMENTS ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message
        })
    }
}

// REPORTS
const getMyReports = async (req, res) => {
    try {
        const userId = req.user.id

        const patientResult = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patientResult.rows.length === 0) {
            return res.status(200).json({
                success: true,
                reports: []
            })
        }

        const patientId = patientResult.rows[0].id

        const result = await pool.query(
            `
            SELECT *
            FROM reports
            WHERE patient_id = $1
            ORDER BY created_at DESC
            `,
            [patientId]
        )

        return res.status(200).json({
            success: true,
            reports: result.rows
        })

    } catch (error) {
        console.log('GET MY REPORTS ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch reports',
            error: error.message
        })
    }
}

// PRESCRIPTIONS
const getMyPrescriptions = async (req, res) => {
    try {
        const userId = req.user.id

        const patientResult = await pool.query(
            `SELECT id FROM patients WHERE user_id = $1`,
            [userId]
        )

        if (patientResult.rows.length === 0) {
            return res.status(200).json({
                success: true,
                prescriptions: []
            })
        }

        const patientId = patientResult.rows[0].id

        const result = await pool.query(
            `
            SELECT *
            FROM prescriptions
            WHERE patient_id = $1
            ORDER BY created_at DESC
            `,
            [patientId]
        )

        return res.status(200).json({
            success: true,
            prescriptions: result.rows
        })

    } catch (error) {
        console.log('GET MY PRESCRIPTIONS ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch prescriptions',
            error: error.message
        })
    }
}

// ================= EXPORT =================
module.exports = {
    createOrUpdatePatientProfile,
    getPatientProfile,
    getMyAppointments,
    getMyReports,
    getMyPrescriptions
}