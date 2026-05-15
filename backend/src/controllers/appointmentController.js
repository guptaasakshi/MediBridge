const pool = require('../db/db')

// =======================
// AUTO PRIORITY FROM SYMPTOMS
// =======================
const getPriorityFromSymptoms = (symptoms = '') => {
    const text = symptoms.toLowerCase()

    if (
        text.includes('chest pain') ||
        text.includes('breathing') ||
        text.includes('heart attack') ||
        text.includes('unconscious') ||
        text.includes('severe bleeding') ||
        text.includes('stroke')
    ) {
        return 'Critical'
    }

    if (
        text.includes('high fever') ||
        text.includes('vomiting') ||
        text.includes('severe pain') ||
        text.includes('dizziness') ||
        text.includes('infection')
    ) {
        return 'High'
    }

    if (
        text.includes('fever') ||
        text.includes('headache') ||
        text.includes('cold') ||
        text.includes('cough') ||
        text.includes('weakness')
    ) {
        return 'Medium'
    }

    return 'normal'
}

// =======================
// CREATE APPOINTMENT
// =======================
const createAppointment = async (req, res) => {
    try {
        const {
            doctor_id,
            appointment_date,
            appointment_time,
            symptoms,
            priority_level,
            notes,
            report_id
        } = req.body

        if (!doctor_id || !appointment_date || !appointment_time) {
            return res.status(400).json({
                success: false,
                message: 'Doctor, appointment date and time are required'
            })
        }

        const patientResult = await pool.query(
            `
            SELECT id, user_id
            FROM patients
            WHERE user_id = $1
            `,
            [req.user.id]
        )

        if (patientResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient profile not found'
            })
        }

        const patient_id = patientResult.rows[0].id

        const patientUser = await pool.query(
            `
            SELECT full_name
            FROM users
            WHERE id = $1
            `,
            [req.user.id]
        )

        const patientName = patientUser.rows[0]?.full_name || 'Patient'

        const doctorResult = await pool.query(
            `
            SELECT id, user_id
            FROM doctors
            WHERE id = $1
            `,
            [doctor_id]
        )

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found'
            })
        }

        const doctorUserId = doctorResult.rows[0].user_id

        const existingAppointment = await pool.query(
            `
            SELECT id
            FROM appointments
            WHERE doctor_id = $1
            AND appointment_date = $2
            AND appointment_time = $3
            AND status != 'cancelled'
            `,
            [doctor_id, appointment_date, appointment_time]
        )

        if (existingAppointment.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Selected slot already booked'
            })
        }

        // ✅ AUTO PRIORITY CALCULATION
        const finalPriority =
            priority_level && priority_level !== 'normal'
                ? priority_level
                : getPriorityFromSymptoms(symptoms)

        const inserted = await pool.query(
            `
            INSERT INTO appointments
            (
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                symptoms,
                priority_level,
                notes,
                status,
                report_id
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
            RETURNING *
            `,
            [
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                symptoms || null,
                finalPriority,
                notes || null,
                'scheduled',
                report_id || null
            ]
        )

        try {
            const notificationResult = await pool.query(
                `
                INSERT INTO notifications
                (
                    user_id,
                    title,
                    message,
                    type,
                    is_read,
                    created_at
                )
                VALUES ($1,$2,$3,$4,$5,NOW())
                RETURNING *
                `,
                [
                    Number(doctorUserId),
                    'New Appointment',
                    `${patientName} booked an appointment on ${appointment_date} at ${appointment_time}. Priority: ${finalPriority}`,
                    'appointment',
                    false
                ]
            )

            console.log('NOTIFICATION INSERTED => ', notificationResult.rows)
        } catch (notificationError) {
            console.log('NOTIFICATION ERROR => ', notificationError)
        }

        return res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            appointment: inserted.rows[0]
        })

    } catch (error) {
        console.log('CREATE APPOINTMENT ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to book appointment',
            error: error.message
        })
    }
}

// =======================
// GET MY APPOINTMENTS
// =======================
const getMyAppointments = async (req, res) => {
    try {
        const patientResult = await pool.query(
            `
            SELECT id
            FROM patients
            WHERE user_id = $1
            `,
            [req.user.id]
        )

        if (patientResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient profile not found'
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
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message
        })
    }
}

// =======================
// GET DOCTOR APPOINTMENTS
// =======================
const getDoctorAppointments = async (req, res) => {
    try {
        const doctorResult = await pool.query(
            `
            SELECT id
            FROM doctors
            WHERE user_id = $1
            `,
            [req.user.id]
        )

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor profile not found'
            })
        }

        const doctor_id = doctorResult.rows[0].id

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
            [doctor_id]
        )

        return res.status(200).json({
            success: true,
            appointments: result.rows
        })

    } catch (error) {
        console.log('GET DOCTOR APPOINTMENTS ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor appointments',
            error: error.message
        })
    }
}

// =======================
// UPDATE APPOINTMENT STATUS
// =======================
const updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params
        const { status } = req.body

        const allowedStatuses = [
            'scheduled',
            'confirmed',
            'completed',
            'cancelled',
            'no_show'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            })
        }

        const updated = await pool.query(
            `
            UPDATE appointments
            SET status = $1
            WHERE id = $2
            RETURNING *
            `,
            [status.toLowerCase(), Number(id)]
        )

        if (updated.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found'
            })
        }

        const appointment = updated.rows[0]

        const patientResult = await pool.query(
            `
            SELECT p.user_id, u.full_name
            FROM patients p
            JOIN users u ON p.user_id = u.id
            WHERE p.id = $1
            `,
            [appointment.patient_id]
        )

        const doctorResult = await pool.query(
            `
            SELECT u.full_name
            FROM doctors d
            JOIN users u ON d.user_id = u.id
            WHERE d.id = $1
            `,
            [appointment.doctor_id]
        )

        if (patientResult.rows.length > 0) {
            const patientUserId = patientResult.rows[0].user_id
            const doctorName = doctorResult.rows[0]?.full_name || 'Doctor'

            try {
                const notificationResult = await pool.query(
                    `
                    INSERT INTO notifications
                    (
                        user_id,
                        title,
                        message,
                        type,
                        is_read,
                        created_at
                    )
                    VALUES ($1,$2,$3,$4,$5,NOW())
                    RETURNING *
                    `,
                    [
                        Number(patientUserId),
                        'Appointment Update',
                        `${doctorName} ${status} your appointment`,
                        'appointment',
                        false
                    ]
                )

                console.log('PATIENT NOTIFICATION INSERTED => ', notificationResult.rows)
            } catch (notificationError) {
                console.log('PATIENT NOTIFICATION ERROR => ', notificationError)
            }
        }

        return res.status(200).json({
            success: true,
            message: 'Appointment updated successfully',
            appointment
        })

    } catch (error) {
        console.log('UPDATE APPOINTMENT STATUS ERROR => ', error)

        return res.status(500).json({
            success: false,
            message: 'Failed to update appointment',
            error: error.message
        })
    }
}

// =======================
// GET DOCTOR SLOTS
// =======================
const getDoctorSlots = async (req, res) => {
    try {
        const { doctorId } = req.params

        const allSlots = [
            '10:00 AM',
            '10:30 AM',
            '11:00 AM',
            '11:30 AM',
            '12:00 PM',
            '01:00 PM',
            '02:00 PM',
            '03:00 PM',
            '04:00 PM'
        ]

        const booked = await pool.query(
            `
            SELECT appointment_time
            FROM appointments
            WHERE doctor_id = $1
            AND appointment_date = CURRENT_DATE
            AND status != 'cancelled'
            `,
            [doctorId]
        )

        const bookedSlots = booked.rows.map(
            item => item.appointment_time
        )

        const slots = allSlots.map(slot => ({
            time: slot,
            available: !bookedSlots.includes(slot)
        }))

        return res.status(200).json({
            success: true,
            slots
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor slots',
            error: error.message
        })
    }
}

module.exports = {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    updateAppointmentStatus,
    getDoctorSlots
}