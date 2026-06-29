const Doctor   = require('../models/Doctor');
const AppError = require('../utils/AppError');

exports.createDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.status(201).json({ success: true, data: doctor });
  } catch (err) { next(err); }
};

exports.getAllDoctors = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    // Optional search by name or specialization
    const filter = {};
    if (req.query.search) {
      filter.$or = [
        { full_name:      { $regex: req.query.search, $options: 'i' } },
        { specialization: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const [doctors, total] = await Promise.all([
      Doctor.find(filter).populate('department_id', 'department_name').skip(skip).limit(limit).sort({ createdAt: -1 }),
      Doctor.countDocuments(filter),
    ]);

    res.json({ success: true, total, page, pages: Math.ceil(total / limit), data: doctors });
  } catch (err) { next(err); }
};

exports.getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate('department_id', 'department_name');
    if (!doctor) return next(new AppError('Doctor not found', 404));
    res.json({ success: true, data: doctor });
  } catch (err) { next(err); }
};

exports.updateDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!doctor) return next(new AppError('Doctor not found', 404));
    res.json({ success: true, data: doctor });
  } catch (err) { next(err); }
};

exports.deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return next(new AppError('Doctor not found', 404));
    res.json({ success: true, message: 'Doctor deleted successfully' });
  } catch (err) { next(err); }
};


// controllers to make orders 