const express = require('express');
const mongoose = require('mongoose');

require('dotenv').config();

const departmentRoutes    = require('./routes/department.routes');
const doctorRoutes        = require('./routes/doctor.routes');
const patientRoutes       = require('./routes/patient.routes');
const appointmentRoutes   = require('./routes/appointment.routes');
const medicalRecordRoutes = require('./routes/medicalRecord.routes');
const errorHandler = require('./middleware/errorHandler');
const app = express();

// Body parser
app.use(express.json());

// Routes
app.use('/api/departments',     departmentRoutes);
app.use('/api/doctors',         doctorRoutes);
app.use('/api/patients',        patientRoutes);
app.use('/api/appointments',    appointmentRoutes);
app.use('/api/medical-records', medicalRecordRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global error handler
app.use(errorHandler);

// Connect to MongoDB then start server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/clinic_center';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
