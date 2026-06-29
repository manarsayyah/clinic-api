const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    patient_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Patient is required'],
    },
    doctor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor is required'],
    },
    appointment_date: {
      type: Date,
      required: [true, 'Appointment date is required'],
    },
    start_time: {
      type: String,
      required: [true, 'Start time is required'],
      match: [/^([0-1]\d|2[0-3]):[0-5]\d$/, 'Time must be in HH:MM format'],
    },
    reason: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ['scheduled', 'completed', 'cancelled'],
        message: 'Status must be scheduled, completed, or cancelled',
      },
      default: 'scheduled',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
