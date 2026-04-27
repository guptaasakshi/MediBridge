const pool = require('../db/db');

const createAppointment = async (req, res) => {
    try {
        const {
            doctor_id,
            appointment_date,
            appointment_time,
            symptoms,
            priority_level,
            notes,
        } = req.body;

        if (!doctor_id || !appointment_date || !appointment_time) {
            return res.status(400).json({
                success: false,
                message: 'Doctor, appointment date, and appointment time are required',
            });
        }

        const patientResult = await pool.query(
            'SELECT id FROM patients WHERE user_id = $1',
            [req.user.id]
        );

        if (patientResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient profile not found. Please create patient profile first.',
            });
        }

        const patient_id = patientResult.rows[0].id;

        const doctorResult = await pool.query(
            'SELECT id FROM doctors WHERE id = $1',
            [doctor_id]
        );

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor not found',
            });
        }

        const inserted = await pool.query(
            `INSERT INTO appointments
       (patient_id, doctor_id, appointment_date, appointment_time, symptoms, priority_level, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
            [
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                symptoms || null,
                priority_level || 'normal',
                notes || null,
                'scheduled',
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Appointment booked successfully',
            appointment: inserted.rows[0],
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to book appointment',
            error: error.message,
        });
    }
};

const getMyAppointments = async (req, res) => {
    try {
        const userId = req.user.id;

        const patientResult = await pool.query(
            'SELECT id FROM patients WHERE user_id = $1',
            [userId]
        );

        if (patientResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient profile not found',
            });
        }

        const patientId = patientResult.rows[0].id;

        const result = await pool.query(
            `SELECT 
          a.*,
          d.specialization,
          u.full_name AS doctor_name
       FROM appointments a
       JOIN doctors d ON a.doctor_id = d.id
       JOIN users u ON d.user_id = u.id
       WHERE a.patient_id = $1
       ORDER BY a.appointment_date DESC, a.appointment_time DESC`,
            [patientId]
        );

        return res.status(200).json({
            success: true,
            appointments: result.rows,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch appointments',
            error: error.message,
        });
    }
};

const getDoctorAppointments = async (req, res) => {
    try {
        const doctorResult = await pool.query(
            'SELECT id FROM doctors WHERE user_id = $1',
            [req.user.id]
        );

        if (doctorResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Doctor profile not found',
            });
        }

        const doctor_id = doctorResult.rows[0].id;

        const result = await pool.query(
            `SELECT a.*, p.phone AS patient_phone, u.full_name AS patient_name
       FROM appointments a
       JOIN patients p ON a.patient_id = p.id
       JOIN users u ON p.user_id = u.id
       WHERE a.doctor_id = $1
       ORDER BY a.appointment_date DESC, a.appointment_time DESC`,
            [doctor_id]
        );

        return res.status(200).json({
            success: true,
            appointments: result.rows,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch doctor appointments',
            error: error.message,
        });
    }
};

const updateAppointmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['scheduled', 'completed', 'cancelled', 'no_show'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value',
            });
        }

        const updated = await pool.query(
            `UPDATE appointments
       SET status = $1
       WHERE id = $2
       RETURNING *`,
            [status, id]
        );

        if (updated.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Appointment not found',
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Appointment status updated successfully',
            appointment: updated.rows[0],
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to update appointment status',
            error: error.message,
        });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    getDoctorAppointments,
    updateAppointmentStatus,
};