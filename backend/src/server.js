require('dotenv').config();

const app = require('./app');
const pool = require('./db/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('Database connected successfully');
        console.log('Database time:', result.rows[0].now);

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Database connection failed:', error.message);
    }
};

startServer();