
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Job Tracker API is running'
    });
});

const applicationRoutes = require('./routes/applicationRoutes');
app.use('/api/applications', applicationRoutes);

const errorHandler = require('./middleware/errorMiddleware');
app.use(errorHandler);

module.exports = app;
