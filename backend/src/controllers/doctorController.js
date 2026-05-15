const pool = require('../db/db')

// =======================
// GET DOCTOR PROFILE
// =======================
const getDoctorProfile = async (req, res) => {
    try {
        const userId = req.user.id

        const result = await pool.query(
            `
            SELECT 
                d.id,
                d.user_id,
                d.department,
                d.specialization,
                d.qualification,
                d.experience_years,
                d.consultation_fee,
                d.phone,
                d.about,
                d.hospital_name,
                d.profile_image,
                d.available_days,
                d.availability_status,
                u.full_name,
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
        console.log('GET DOCTOR PROFILE ERROR:', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor profile',
            error: error.message,
        })
    }
}

// =======================
// GET DOCTOR BY ID
// =======================
const getDoctorById = async (req, res) => {
    try {
        const { id } = req.params

        const result = await pool.query(
            `
            SELECT
                d.id,
                d.department,
                d.specialization,
                d.qualification,
                d.experience_years,
                d.consultation_fee,
                d.phone,
                d.about,
                d.hospital_name,
                d.profile_image,
                d.available_days,
                d.availability_status,
                u.full_name,
                u.email
            FROM doctors d
            JOIN users u ON d.user_id = u.id
            WHERE d.id = $1
            `,
            [id]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
            })
        }

        return res.status(200).json({
            success: true,
            doctor: result.rows[0],
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor',
            error: error.message,
        })
    }
}

// =======================
// CREATE / UPDATE PROFILE
// =======================
const createOrUpdateDoctorProfile = async (req, res) => {
    try {
        const {
            department,
            specialization,
            qualification,
            experience_years,
            consultation_fee,
            phone,
            about,
            hospital_name,
            profile_image,
            available_days,
            availability_status
        } = req.body

        const userId = req.user.id

        const existing = await pool.query(
            `SELECT id FROM doctors WHERE user_id = $1`,
            [userId]
        )

        if (existing.rows.length > 0) {
            const updated = await pool.query(
                `
                UPDATE doctors
                SET
                    department = $1,
                    specialization = $2,
                    qualification = $3,
                    experience_years = $4,
                    consultation_fee = $5,
                    phone = $6,
                    about = $7,
                    hospital_name = $8,
                    profile_image = $9,
                    available_days = $10,
                    availability_status = $11
                WHERE user_id = $12
                RETURNING *
                `,
                [
                    department,
                    specialization,
                    qualification,
                    experience_years,
                    consultation_fee,
                    phone,
                    about,
                    hospital_name,
                    profile_image,
                    available_days,
                    availability_status || 'available',
                    userId
                ]
            )

            return res.status(200).json({
                success: true,
                message: 'Doctor profile updated',
                profile: updated.rows[0]
            })
        }

        const inserted = await pool.query(
            `
            INSERT INTO doctors (
                user_id,
                department,
                specialization,
                qualification,
                experience_years,
                consultation_fee,
                phone,
                about,
                hospital_name,
                profile_image,
                available_days,
                availability_status
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
            RETURNING *
            `,
            [
                userId,
                department,
                specialization,
                qualification,
                experience_years,
                consultation_fee,
                phone,
                about,
                hospital_name,
                profile_image,
                available_days,
                availability_status || 'available'
            ]
        )

        return res.status(201).json({
            success: true,
            message: 'Doctor profile created',
            profile: inserted.rows[0]
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to create/update doctor profile',
            error: error.message
        })
    }
}

// =======================
// GET TODAY APPOINTMENTS
// =======================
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
                message: 'Doctor profile not found'
            })
        }

        const doctorId = doctorResult.rows[0].id

        const result = await pool.query(
            `
            SELECT
                a.*,
                p.phone AS patient_phone,
                p.age AS patient_age,
                u.full_name AS patient_name
            FROM appointments a
            JOIN patients p ON a.patient_id = p.id
            JOIN users u ON p.user_id = u.id
            WHERE a.doctor_id = $1
            ORDER BY a.appointment_date DESC, a.appointment_time DESC
            `,
            [doctorId]
        )

        return res.status(200).json({
            success: true,
            appointments: result.rows
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// =======================
// GET PENDING REPORTS
// =======================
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
                message: 'Doctor profile not found'
            })
        }

        const doctorId = doctorResult.rows[0].id

        const result = await pool.query(
            `
            SELECT *
            FROM reports
            WHERE doctor_id = $1
            AND status = 'pending'
            ORDER BY created_at DESC
            `,
            [doctorId]
        )

        return res.status(200).json({
            success: true,
            reports: result.rows
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// =======================
// GET NOTIFICATIONS
// =======================
const getDoctorNotifications = async (req, res) => {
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
            message: error.message
        })
    }
}

// =======================
// GET DOCTORS BY DEPARTMENT
// =======================
const getDoctorsByDepartment = async (req, res) => {
    try {
        const { department } = req.params

        const searchText = department.toLowerCase()

        let result

        if (
            searchText.includes('general') ||
            searchText.includes('physician') ||
            searchText.includes('medicine') ||
            searchText.includes('internal')
        ) {
            result = await pool.query(
                `
                SELECT
                    d.id,
                    d.department,
                    d.specialization,
                    d.qualification,
                    d.experience_years,
                    d.consultation_fee,
                    d.phone,
                    d.about,
                    d.hospital_name,
                    d.profile_image,
                    d.available_days,
                    d.availability_status,
                    u.full_name,
                    u.email
                FROM doctors d
                JOIN users u ON d.user_id = u.id
                WHERE
                    LOWER(d.department) LIKE '%general%'
                    OR LOWER(d.specialization) LIKE '%general%'
                    OR LOWER(d.department) LIKE '%medicine%'
                    OR LOWER(d.specialization) LIKE '%medicine%'
                    OR LOWER(d.specialization) LIKE '%physician%'
                    OR LOWER(d.specialization) LIKE '%internal%'
                ORDER BY d.id ASC
                `
            )
        } else if (
            searchText.includes('cardio') ||
            searchText.includes('heart')
        ) {
            result = await pool.query(
                `
                SELECT
                    d.id,
                    d.department,
                    d.specialization,
                    d.qualification,
                    d.experience_years,
                    d.consultation_fee,
                    d.phone,
                    d.about,
                    d.hospital_name,
                    d.profile_image,
                    d.available_days,
                    d.availability_status,
                    u.full_name,
                    u.email
                FROM doctors d
                JOIN users u ON d.user_id = u.id
                WHERE
                    LOWER(d.department) LIKE '%cardio%'
                    OR LOWER(d.specialization) LIKE '%cardio%'
                    OR LOWER(d.department) LIKE '%heart%'
                    OR LOWER(d.specialization) LIKE '%heart%'
                ORDER BY d.id ASC
                `
            )
        } else {
            result = await pool.query(
                `
                SELECT
                    d.id,
                    d.department,
                    d.specialization,
                    d.qualification,
                    d.experience_years,
                    d.consultation_fee,
                    d.phone,
                    d.about,
                    d.hospital_name,
                    d.profile_image,
                    d.available_days,
                    d.availability_status,
                    u.full_name,
                    u.email
                FROM doctors d
                JOIN users u ON d.user_id = u.id
                WHERE
                    LOWER(d.department) LIKE LOWER($1)
                    OR LOWER(d.specialization) LIKE LOWER($1)
                ORDER BY d.id ASC
                `,
                [`%${department}%`]
            )
        }

        return res.status(200).json({
            success: true,
            doctors: result.rows
        })

    } catch (error) {
        console.log('GET DOCTORS BY DEPARTMENT ERROR:', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctors',
            error: error.message
        })
    }
}

// =======================
// EXPORTS
// =======================
module.exports = {
    getDoctorProfile,
    getDoctorById,
    createOrUpdateDoctorProfile,
    getTodayAppointments,
    getPendingReports,
    getDoctorNotifications,
    getDoctorsByDepartment
}