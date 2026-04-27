const pool = require('../db/db');

const getPatientProfile = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, full_name, email, role, created_at FROM users WHERE id = $1',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Patient not found',
            });
        }

        return res.status(200).json({
            success: true,
            profile: result.rows[0],
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch patient profile',
            error: error.message,
        });
    }
};

const updatePatientProfile = async (req, res) => {
    try {
        const { full_name, email } = req.body;

        const result = await pool.query(
            `UPDATE users
       SET full_name = $1, email = $2
       WHERE id = $3
       RETURNING id, full_name, email, role, created_at`,
            [full_name, email, req.user.id]
        );

        return res.status(200).json({
            success: true,
            message: 'Patient profile updated successfully',
            profile: result.rows[0],
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to update patient profile',
            error: error.message,
        });
    }
};

module.exports = {
    getPatientProfile,
    updatePatientProfile,
};