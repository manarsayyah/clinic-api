const Patient  = require('../models/Patient');
const AppError = require('../utils/AppError');

exports.createPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json({ success: true, data: patient });
  } catch (err) { next(err); }
};

exports.getAllPatients = async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const skip  = (page - 1) * limit;

    const filter = {};
    if (req.query.search) {
      filter.$or = [
        { full_name: { $regex: req.query.search, $options: 'i' } },
        { phone:     { $regex: req.query.search, $options: 'i' } },
      ];
    }
    if (req.query.blood_group) filter.blood_group = req.query.blood_group;
    if (req.query.gender)      filter.gender      = req.query.gender;

    const [patients, total] = await Promise.all([
      Patient.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Patient.countDocuments(filter),
    ]);

    res.json({ success: true, total, page, pages: Math.ceil(total / limit), data: patients });
  } catch (err) { next(err); }
};

exports.getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return next(new AppError('Patient not found', 404));
    res.json({ success: true, data: patient });
  } catch (err) { next(err); }
};

exports.updatePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!patient) return next(new AppError('Patient not found', 404));
    res.json({ success: true, data: patient });
  } catch (err) { next(err); }
};

exports.deletePatient = async (req, res, next) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return next(new AppError('Patient not found', 404));
    res.json({ success: true, message: 'Patient deleted successfully' });
  } catch (err) { next(err); }
};
