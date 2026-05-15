const pool = require('../db/db');

const generateTriage = async (req, res) => {
    try {
        // ✅ FIX 1: userId missing tha (sabse bada bug)
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized - user not found'
            });
        }

        // ✅ FIX 2: multiple fields support
        const {
            symptoms,
            duration,
            severity,
            age,
            gender
        } = req.body;

        // ✅ FIX 3: proper validation
        if (!symptoms || symptoms.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Symptoms are required'
            });
        }

        // 🔥 AI LOGIC (simple rules-based)
        let risk_level = 'Low';
        let suggested_department = 'General Physician';
        let summary = 'Routine check recommended';

        const text = symptoms.toLowerCase();

        if (text.includes('chest pain') || text.includes('breath')) {
            risk_level = 'High';
            suggested_department = 'Cardiologist';
            summary = 'Possible serious condition';
        } else if (text.includes('fever')) {
            risk_level = 'Medium';
            suggested_department = 'General Physician';
            summary = 'Possible infection';
        } else if (text.includes('headache')) {
            risk_level = 'Low';
            summary = 'Mild condition';
        }

        // ✅ FIX 4: patient fetch safe
        const patient = await pool.query(
            'SELECT id FROM patients WHERE user_id = $1',
            [userId]
        );

        if (patient.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Patient profile missing'
            });
        }

        const patientId = patient.rows[0].id;

        // doctor optional
        const doctorId = null;

        // ✅ FIX 5: safer insert (no missing columns crash)
        const report = await pool.query(
            `INSERT INTO reports 
            (patient_id, doctor_id, report_name, status, result_summary, report_data, created_at)
            VALUES ($1, $2, $3, $4, $5, $6, NOW())
            RETURNING *`,
            [
                patientId,
                doctorId,
                'AI Health Report',
                'generated',
                summary,
                JSON.stringify({
                    symptoms,
                    duration,
                    severity,
                    age,
                    gender,
                    risk_level,
                    suggested_department
                })
            ]
        );

        // ✅ FINAL RESPONSE
        return res.json({
            success: true,
            triage: {
                risk_level,
                suggested_department,
                summary,
                based_on: symptoms,
                extra: { duration, severity, age, gender }
            },
            report: report.rows[0]
        });

    } catch (error) {
        console.error("AI ERROR:", error);

        return res.status(500).json({
            success: false,
            message: 'AI triage failed',
            error: error.message
        });
    }
};

module.exports = { generateTriage };