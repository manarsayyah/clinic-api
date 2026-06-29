const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    department_name: {
      type: String,
      required: [true, 'Department name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);

//  models  ( how the data is look like)