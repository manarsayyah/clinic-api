const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [3, 'Name must be at least 3 characters'],
    },
    department_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      required: [true, 'Department is required'],
    },
    specialization: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      match: [/^\d{7,15}$/, 'Phone must be 7-15 digits'],
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    gender: {
      type: String,
      enum: { values: ['Male', 'Female'], message: 'Gender must be Male or Female' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
